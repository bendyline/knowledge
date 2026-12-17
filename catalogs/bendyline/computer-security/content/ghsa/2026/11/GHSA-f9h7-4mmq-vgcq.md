---
id: "ghsa-f9h7-4mmq-vgcq"
title: "GHSA-f9h7-4mmq-vgcq: Klever Go counts bitmap padding bits toward BLS quorum, allowing blocks with insufficient signatures"
aliases:
  - "GHSA-f9h7-4mmq-vgcq"
  - "CVE-2026-58262"
order: 79738876
ghsa:
  id: "GHSA-f9h7-4mmq-vgcq"
  severity: "HIGH"
  published: "2026-11-23T20:55:35Z"
  modified: "2026-11-23T20:55:35Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/klever-io/klever-go"
  cwes:
    - "CWE-345"
    - "CWE-347"
---

# GHSA-f9h7-4mmq-vgcq: Klever Go counts bitmap padding bits toward BLS quorum, allowing blocks with insufficient signatures

| Field | Value |
| --- | --- |
| Advisory | GHSA-f9h7-4mmq-vgcq |
| Aliases | CVE-2026-58262 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-345](https://cwe.mitre.org/data/definitions/345.html), [CWE-347](https://cwe.mitre.org/data/definitions/347.html) |
| Published | 2026-11-23T20:55:35Z |
| Modified | 2026-11-23T20:55:35Z |
| Reviewed by GitHub | 2026-11-23T20:55:35Z |
| Published by NVD | 2026-08-07T22:16:59Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/klever-io/klever-go | introduced 0, fixed 1.7.20 |  |

## Details

#### Summary

When validating an incoming block header, `HeaderSigVerifier.verifyConsensusSize` counts *every* set bit in `PubKeysBitmap` — including bits that correspond to no validator (the padding bits of the final byte, which exist whenever the consensus group size is not a multiple of 8). The subsequent BLS aggregate-signature verification (`blsMultiSigner.Verify`) only checks signature validity for real validator indices and silently ignores those padding bits. As a result, a malicious or compromised block producer can set the padding bits to make the on-bits reach the PBFT quorum while only gathering a smaller number of real validator signature shares, causing a block to be accepted as correctly signed without a genuine two-thirds validator quorum.

#### Details

Quorum counter counts padding bits — `core/process/headerCheck/headerSignatureVerify.go:145-183`:

```go
func (hsv *HeaderSigVerifier) verifyConsensusSize(consensusPubKeys []string, header data.HeaderHandler) error {
	consensusSize := len(consensusPubKeys)
	bitmap := header.GetPubKeysBitmap()

	expectedBitmapSize := consensusSize / 8
	if consensusSize%8 != 0 {
		expectedBitmapSize++
	}
	if len(bitmap) != expectedBitmapSize {
		...
		return ErrWrongSizeBitmap
	}

	numOfOnesInBitmap := 0
	for index := range bitmap {
		numOfOnesInBitmap += bits.OnesCount8(bitmap[index])   // <-- counts ALL bits incl. padding
	}

	minNumRequiredSignatures := consensus.GetPBFTThreshold(consensusSize)
	...
	if numOfOnesInBitmap >= minNumRequiredSignatures {
		return nil
	}
	...
	return ErrNotEnoughSignatures
}
```

The bitmap-byte-length check above only ensures the byte array is the right *size*; it never requires the padding bits (bits `[consensusSize … expectedBitmapSize*8)`) to be zero. So any combination of padding bits is accepted toward the quorum.

`VerifySignature` (`:92-143`) then builds the verifier from the *real* public keys, sets the aggregate signature, and calls `verifier.Verify(hash, bitmap)`.

The BLS verifier ignores padding bits — `crypto/signing/multisig/blsMultisig.go:272-297`:

```go
func (bms *blsMultiSigner) Verify(message []byte, bitmap []byte) error {
	...
	maxFlags := len(bitmap) * 8
	flagsMismatch := maxFlags < len(bms.data.pubKeys)   // only rejects *too few* bytes
	if flagsMismatch {
		return crypto.ErrBitmapMismatch
	}

	pubKeys := make([]crypto.PublicKey, 0)
	for i := range bms.data.pubKeys {                    // <-- only real validator indices
		err := bms.isIndexInBitmap(uint16(i), bitmap)
		if err != nil {
			continue
		}
		pubKeys = append(pubKeys, bms.data.pubKeys[i])
	}

	return bms.llSigner.VerifyAggregatedSig(bms.keyGen.Suite(), pubKeys, bms.data.aggSig, message)
}
```

Because the loop only walks `range bms.data.pubKeys`, a bit set at position `i >= len(pubKeys)` is never inspected by `isIndexInBitmap` and is therefore silently dropped from signature verification, even though `verifyConsensusSize` already counted it toward quorum.

PBFT threshold — `core/consensus/consensus.go:5-8` (`consensusSize*2/3 + 1`) and fallback `:10-13` (`consensusSize/2 + 1`).

Reachable from received blocks — `core/process/block/interceptedBlocks/interceptedBlock.go:181-201` runs `CheckValidity()` → `VerifySignature` on every header received from peers.

##### Worked example (consensus size = 5)

- Required PBFT quorum: `5*2/3 + 1 = 4`.
- Valid validator bit positions: 0..4. Bits 5, 6, 7 are padding (no validator).
- Attacker gathers only **one** real signature share (validator 0) and aggregates it.
- Sets bitmap byte to `0b1110_0001` (`0xE1`): bit 0 (real) + bits 5, 6, 7 (padding).
- `verifyConsensusSize` sees `bits.OnesCount8(0xE1) = 4` ≥ 4 → passes quorum.
- `blsMultiSigner.Verify` only validates against validator 0's public key (padding ignored) → passes.
- The block is accepted with one real signer instead of four.

For any `consensusSize` not divisible by 8, up to `8 - (consensusSize % 8)` fake "padding" signatures can be counted toward quorum. On a 21-member group (one padding bit) the attacker shaves one vote; on smaller/sharded groups with `consensusSize % 8` close to 7 the relative impact is larger.

#### PoC

Reproduced locally against current `develop` (`085a5d1`) with this test (run under `core/process/headerCheck`, removed after verification):

```go
func TestPOCHeaderSigVerifierCountsPaddingBitsTowardQuorum(t *testing.T) {
	args := createHeaderSigVerifierArgs()
	args.NodesCoordinator = &cMock.NodesCoordinatorMock{
		GetValidatorsPublicKeysCalled: func(_ []byte, _ uint64, _ uint32) ([]string, error) {
			return []string{"pk0", "pk1", "pk2", "pk3", "pk4"}, nil // consensus size 5 -> need 4
		},
	}
	verifyCalled := false
	args.MultiSigVerifier = &cMock.BelNevMock{
		CreateMock: func(pubKeys []string, index uint16) (crypto.MultiSigner, error) {
			return &cMock.BelNevMock{
				VerifyMock: func(msg []byte, bitmap []byte) error {
					verifyCalled = true          // verifier is reached even though only 1 real signer bit is set
					require.Equal(t, []byte{0xe1}, bitmap)
					return nil                  // single-signer aggregate verifies OK
				},
			}, nil
		},
	}
	hdrSigVerifier, _ := headerCheck.NewHeaderSigVerifier(args)
	header := &block.Block{
		Header:        &block.BlockHeader{PrevRandSeed: []byte("seed")},
		PubKeysBitmap: []byte{0xe1}, // bit0 (real) + padding bits 5,6,7 => counted as 4/5 quorum
		Signature:     []byte("aggregate-of-only-real-bit-0"),
	}
	err := hdrSigVerifier.VerifySignature(header)
	require.NoError(t, err)   // <-- accepted with 1 real signature instead of the required 4
	require.True(t, verifyCalled)
}
```

Run: `go test ./core/process/headerCheck -run TestPOCHeaderSigVerifierCountsPaddingBitsTowardQuorum -count=1` → `ok`. The test asserts the current code accepts the header; a corrected implementation must return an error because only one real signer bit is set.

#### Impact

This is an improper-verification / consensus-integrity vulnerability. A block proposer who can produce a valid leader signature plus a single valid aggregate BLS signature share can still satisfy the block-level quorum check by populating the padding bits of `PubKeysBitmap`. This weakens the PBFT two-thirds assumption: blocks can be accepted with fewer honest validator signatures than the protocol requires, enabling acceptance of attacker-favored blocks under collusion/compromise below the intended threshold and undermining finality guarantees. Any node that imports/intercepts headers (`interceptedBlock.CheckValidity`) is affected. Note the attacker still needs at least one valid consensus-group signature share and a valid leader signature, hence `PR:L` / `AC:H`.

#### Suggested fix

In `verifyConsensusSize`, count only bits whose index `< consensusSize` and additionally reject any non-zero bit in the padding region of the final bitmap byte (i.e. mask the last byte with `(1 << (consensusSize % 8)) - 1` before counting, and fail if the original last byte has bits set above that mask). Mirror the same padding-bit rejection in `blsMultiSigner.Verify` so the verifier fails closed rather than silently ignoring unknown bits.

## References

- WEB: <https://github.com/klever-io/klever-go/security/advisories/GHSA-f9h7-4mmq-vgcq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-58262>
- WEB: <https://github.com/klever-io/klever-go/commit/a11cb28e495e608d8034dbe83a91e89d0c68e0f7>
- PACKAGE: <https://github.com/klever-io/klever-go>
