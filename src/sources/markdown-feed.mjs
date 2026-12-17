import { matchesGlob, posix } from 'node:path';
import { splitFrontmatterBlock } from '@bendyline/squisq/markdown';
import { sha256 } from '../files.mjs';
import { normalizeDocument, resolveSourceLink } from '../normalize.mjs';
import { fromSource, front } from './record-markdown.mjs';
import { protectExtensionSyntax } from './markup-markdown.mjs';

// Markdown guidance (OWASP Cheat Sheets, OpenSSF guides, the OWASP Top 10 for
// LLM applications). Selected documents are normalized like other imported
// Markdown: images omitted with alt text kept, links between selected
// documents rewritten, other relative links pointed at the pinned source.
// Jekyll/Liquid tags are site templating and are removed.
const LIQUID = /\{%-?[\s\S]*?-?%\}/g;

export async function markdownFeed(feed, { repo, output, log }) {
  const root = feed.root === '.' ? '' : feed.root;
  const listing = await repo.listAll(root);
  if (listing === null) throw new Error(`${feed.root}: listing truncated`);
  if (!listing) throw new Error(`${feed.root}: not found`);
  const relative = (path) => (root ? path.slice(root.length + 1) : path);
  const selected = listing.filter((e) => e.type === 'blob' && /\.md$/i.test(e.path) && feed.include.some((g) => matchesGlob(relative(e.path), g)) && !feed.exclude.some((g) => matchesGlob(relative(e.path), g)));
  if (!selected.length) throw new Error(`${feed.repository}: no Markdown documents match the selection`);
  const mapping = new Map(selected.map((e) => [e.path, `${feed.path}/${relative(e.path)}`]));
  const files = await repo.readMany(selected);
  let liquid = 0;
  for (const file of files) {
    const output_ = mapping.get(file.path);
    const blob = `https://github.com/${repo.repository}/blob/${repo.revision}/${file.path.split('/').map(encodeURIComponent).join('/')}`;
    const markdown = await fromSource(file.path, async () => {
      let text = new TextDecoder('utf-8', { fatal: true }).decode(file.bytes).replace(/\r\n?/g, '\n');
      const { frontmatter, body } = splitFrontmatterBlock(text);
      const stripped = body.replace(LIQUID, '');
      if (stripped !== body) { liquid++; text = (frontmatter ?? '') + stripped; }
      const result = await normalizeDocument(Buffer.from(text), posix.basename(file.path), { images: 'omit', rewriteUrl: (url) => resolveSourceLink(url, file.path, output_, mapping, blob) });
      const markdown = protectExtensionSyntax(result.markdown, file.path);
      // Documents that start below H1 (the OWASP LLM Top 10) would otherwise be
      // titled by file name; take the title from their first heading.
      const heading = !frontmatter && !/^# \S/m.test(markdown) ? /^#{2,6} +(.+?)\s*#*\s*$/m.exec(markdown)?.[1] : undefined;
      return heading ? `${front({ title: heading.replace(/\\(.)/g, '$1') })}${markdown}` : markdown;
    });
    output.add(output_, markdown, { url: blob, sourceSha256: sha256(file.bytes), transformation: 'Markdown normalized; images omitted with alt text kept; links between selected documents rewritten and other relative links pointed at the pinned source; Jekyll tags removed' });
  }
  output.topic(`${feed.path}/_topic.yaml`, { name: feed.name, description: feed.description, order: feed.order }, { url: `https://github.com/${repo.repository}`, transformation: 'Folder name and description from the feed configuration' });
  if (liquid) log(`${liquid} documents had Jekyll tags removed`);
  log(`${files.length} documents`);
  return { evidence: { documents: files.length, root: feed.root, include: feed.include, exclude: feed.exclude } };
}
