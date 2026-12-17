import { parseMarkdown, walkMarkdownTree } from '@bendyline/squisq/markdown';
import { codeSpan, escapeInlineText } from './markdown-text.mjs';
import { localName } from './xml.mjs';

// Renders HTML-like markup from structured sources (CWE's XHTML, CodeQL query
// help) to Markdown. Text is escaped so it stays literal; only the source's own
// structure (paragraphs, lists, links, emphasis, code, tables) becomes markup.

const BLOCK = new Set(['p', 'div', 'ul', 'ol', 'li', 'pre', 'table', 'blockquote', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'dl', 'dt', 'dd', 'hr']);
const isBlock = (node) => typeof node !== 'string' && (BLOCK.has(localName(node).toLowerCase()) || node.block);
const collapse = (text) => text.replace(/\s+/g, ' ');
const raw = (node) => (typeof node === 'string' ? node : localName(node).toLowerCase() === 'br' ? '\n' : (node.children ?? []).map(raw).join(''));

export function inlineMarkup(nodes, options = {}) {
  let out = '';
  const append = (piece) => { out += piece; };
  for (const node of nodes) {
    if (typeof node === 'string') { append(escapeInlineText(collapse(node), !out.trim())); continue; }
    const tag = localName(node).toLowerCase();
    const inner = () => inlineMarkup(node.children ?? [], options);
    if (tag === 'br') append(options.breaks === false ? ' ' : '\\\n');
    else if (['code', 'tt', 'kbd', 'samp'].includes(tag)) { const text = collapse(raw(node)).trim(); if (text) append(codeSpan(text)); }
    else if (['b', 'strong'].includes(tag)) { const text = inner().trim(); if (text) append(`**${text}**`); }
    else if (['i', 'em', 'cite'].includes(tag)) { const text = inner().trim(); if (text) append(`*${text}*`); }
    else if (tag === 'a') {
      const href = options.resolveLink ? options.resolveLink(node.attrs.href) : node.attrs.href;
      const text = inner().trim() || (href ? escapeInlineText(href) : '');
      append(href && /^(?:https?:\/\/|\.{0,2}\/?[\w-])/.test(href) && !/^javascript:/i.test(href) ? `[${text}](${href.replaceAll(' ', '%20').replaceAll('(', '%28').replaceAll(')', '%29')})` : text);
    } else if (tag === 'img') { if (node.attrs.alt) append(escapeInlineText(node.attrs.alt)); }
    else append(inner());
  }
  return out;
}

export function blockMarkup(nodes, options = {}) {
  const blocks = []; let run = []; let orphanList = -1;
  const flush = () => {
    const text = inlineMarkup(run, options).replace(/^(?:\s|\\\n)+|(?:\s|\\\n)+$/g, '').replace(/ *\\\n */g, '\\\n');
    if (text) blocks.push(text);
    run = [];
  };
  for (const node of nodes) {
    const replacement = typeof node === 'string' ? undefined : options.custom?.(node);
    if (replacement !== undefined) { flush(); blocks.push(replacement); continue; }
    if (!isBlock(node)) { run.push(node); continue; }
    flush();
    const tag = localName(node).toLowerCase();
    const children = node.children ?? [];
    if (tag === 'pre') blocks.push(fence(raw(node), node.attrs.lang ?? ''));
    else if (tag === 'ul' || tag === 'ol') {
      const items = children.filter((c) => typeof c !== 'string' && localName(c).toLowerCase() === 'li');
      blocks.push(items.map((li, n) => {
        const marker = tag === 'ol' ? `${n + 1}. ` : '- ';
        const body = blockMarkup(li.children ?? [], options) || ' ';
        return marker + body.split('\n').map((line, k) => (k && line ? ' '.repeat(marker.length) + line : line)).join('\n');
      }).join('\n'));
    } else if (tag === 'li') {
      // A list item outside a list (CodeQL's <references>) is still a list item.
      const body = blockMarkup(children, options) || ' ';
      const item = `- ${body.split('\n').map((line, k) => (k && line ? `  ${line}` : line)).join('\n')}`;
      if (orphanList >= 0 && orphanList === blocks.length - 1) blocks[orphanList] += `\n${item}`;
      else { blocks.push(item); orphanList = blocks.length - 1; }
    } else if (tag === 'table') {
      const rows = [];
      const walk = (n) => { for (const c of n.children ?? []) if (typeof c !== 'string') { if (localName(c).toLowerCase() === 'tr') rows.push(c); else walk(c); } };
      walk(node);
      const cells = rows.map((tr) => (tr.children ?? []).filter((c) => typeof c !== 'string' && ['td', 'th'].includes(localName(c).toLowerCase())).map((c) => inlineMarkup(c.children ?? [], { ...options, breaks: false }).trim()));
      const width = Math.max(0, ...cells.map((r) => r.length));
      if (width) {
        const pad = (r) => [...r, ...Array(width - r.length).fill('')];
        blocks.push([`| ${pad(cells[0]).join(' | ')} |`, `| ${Array(width).fill('---').join(' | ')} |`, ...cells.slice(1).map((r) => `| ${pad(r).join(' | ')} |`)].join('\n'));
      }
    } else if (tag === 'blockquote') blocks.push(blockMarkup(children, options).split('\n').map((l) => `> ${l}`.trimEnd()).join('\n'));
    else if (/^h[1-6]$/.test(tag)) { const text = inlineMarkup(children, { ...options, breaks: false }).trim(); if (text) blocks.push(`${'#'.repeat(Math.min(6, Number(tag[1]) + (options.headingOffset ?? 2)))} ${text}`); }
    else if (tag === 'hr') blocks.push('---');
    else { const inner = blockMarkup(children, options); if (inner) blocks.push(inner); }
  }
  flush();
  return blocks.join('\n\n');
}

export function fence(text, language = '') {
  const body = dedent(String(text).replace(/\r\n?/g, '\n').replace(/^\n+|\s+$/g, ''));
  const ticks = '`'.repeat(Math.max(3, ...Array.from(body.matchAll(/`{3,}/g), (m) => m[0].length + 1)));
  return `${ticks}${language}\n${body}\n${ticks}`;
}
function dedent(text) {
  const lines = text.split('\n');
  const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => /^[ \t]*/.exec(l)[0].length));
  return Number.isFinite(indent) && indent ? lines.map((l) => l.slice(indent)).join('\n') : text;
}

// Imported Markdown is written for CommonMark/GFM. Squisq additionally reads
// `:name` as a text directive and `$...$` as math, which would change how
// ordinary prose such as `iam:PassRole` or prices renders. Escape exactly the
// delimiters of those nodes, then confirm none remain.
const EXTENSIONS = new Set(['inlineMath', 'math', 'textDirective', 'leafDirective', 'containerDirective']);
export function protectExtensionSyntax(markdown, label) {
  let text = markdown;
  for (let round = 0; round < 5; round++) {
    const offsets = new Set();
    walkMarkdownTree(parseMarkdown(text), (node) => {
      if (!EXTENSIONS.has(node.type) || !node.position) return;
      const start = node.position.start.offset; const end = node.position.end.offset;
      if (node.type.endsWith('Directive')) { for (let i = start; i < end && text[i] === ':'; i++) offsets.add(i); }
      else { for (let i = start; i < end && text[i] === '$'; i++) offsets.add(i); for (let i = end - 1; i > start && text[i] === '$'; i--) offsets.add(i); }
    });
    if (!offsets.size) return text;
    for (const offset of [...offsets].sort((a, b) => b - a)) text = `${text.slice(0, offset)}\\${text.slice(offset)}`;
  }
  throw new Error(`${label}: Markdown extension syntax could not be neutralized`);
}

// Escaped text can never produce these; finding one means a renderer bug.
const UNSAFE = new Set(['html', 'inlineMath', 'math', 'textDirective', 'leafDirective', 'containerDirective', 'image', 'imageReference', 'definition']);
export function assertSafeMarkdown(markdown, label) {
  walkMarkdownTree(parseMarkdown(markdown), (node) => {
    if (UNSAFE.has(node.type)) throw new Error(`${label}: rendered Markdown contains ${node.type}`);
  });
  return markdown;
}
