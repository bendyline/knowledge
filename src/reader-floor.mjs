// Gilde advertises every catalog version to every Gezel install. A version in an
// archive format that older readers cannot open needs a minGezelVersion floor, so
// those installs skip it instead of failing to open it. Each floor is the first
// Gezel desktop release whose reader supports the format, from the gezk format
// generations in bendyline/gezel. Releases in formats 0.5 and 0.6 have always
// been published without a floor.
export const READER_FLOORS = Object.freeze({ '0.5': null, '0.6': null, '0.7': '1.26279.87' });

const VERSION = /^\d+(\.\d+)*$/;

function compareVersions(a, b) {
  const x = a.split('.').map(Number); const y = b.split('.').map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0);
  return 0;
}

// The floor to advertise: the format's floor, or a higher one from the catalog
// manifest. A format without a recorded floor is refused, so a toolchain upgrade
// cannot publish archives that existing readers cannot open.
export function gezelFloor(formatVersion, configured) {
  if (!Object.hasOwn(READER_FLOORS, formatVersion)) throw new Error(`No Gezel reader floor is recorded for archive format ${formatVersion}; add the first Gezel desktop release that opens it to READER_FLOORS in src/reader-floor.mjs`);
  if (configured !== undefined && !VERSION.test(configured)) throw new Error(`Invalid minGezelVersion ${configured}`);
  return [READER_FLOORS[formatVersion], configured].filter(Boolean).sort(compareVersions).at(-1);
}
