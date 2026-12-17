import { parseMarkdown } from '@bendyline/squisq/markdown';

// Structured feeds (JSON/CSV records) are rendered by templates rather than by
// converting source documents. Their field values are literal text: nothing in
// them may become emphasis, HTML, links, headings, list markers, or Squisq
// template/math/directive syntax. URLs become explicit <autolinks>, so text
// escapes next to them cannot be absorbed into a bare GFM link.
const URLS = /https?:\/\/[^\s<>"'`\\{}|^]+/g;
function trimUrl(url) {
  const unbalanced = () => url.endsWith(')') && url.split(')').length > url.split('(').length;
  while (/[.,;:!?'"*_~]$/.test(url) || unbalanced()) url = url.slice(0, -1);
  return url;
}
const ENTITY = /&(?=#\d+;|#x[0-9a-f]+;|[a-z][a-z0-9]*;)/gi;

function escapeRun(text, atStart) {
  let out = text
    .replace(/[\\`*[\]<>{}$~|]/g, (c) => `\\${c}`)
    .replace(ENTITY, '\\&')
    // Intraword underscores cannot open emphasis; keep identifiers readable.
    .replace(/(?<![\p{L}\p{N}])_|_(?![\p{L}\p{N}])/gu, '\\_')
    // Squisq reads `:name` as a text directive.
    .replace(/:(?=[\p{L}])/gu, '\\:');
  // Block markers only matter at the start of a line and before a space.
  if (atStart) out = out.replace(/^(\s*)([#+=-])(?=[\s#=-]|$)/, '$1\\$2').replace(/^(\s*\d{1,9})([.)])(?=\s|$)/, '$1\\$2');
  return out;
}

// Paragraphs joined by blank lines; hard breaks become newlines. Anything other
// than plain text, links, and breaks means the source text became markup.
function plainText(tree) {
  const inline = (node) => {
    if (node.type === 'text') return node.value;
    if (node.type === 'break') return '\n';
    if (node.type === 'link') return node.children.map(inline).join('');
    throw new Error(`unexpected ${node.type} node`);
  };
  return tree.children.map((block) => {
    if (block.type !== 'paragraph') throw new Error(`unexpected ${block.type} block`);
    return block.children.map(inline).join('');
  }).join('\n\n');
}
function verifyLiteral(markdown, expected, label) {
  let parsed;
  try { parsed = plainText(parseMarkdown(markdown)); } catch (error) { throw new Error(`${label}: Markdown rendering is not literal (${error.message})`, { cause: error }); }
  if (parsed !== expected) throw new Error(`${label}: Markdown rendering changed the source text`);
}

function escapeLine(text) {
  let out = ''; let last = 0;
  for (const match of text.matchAll(URLS)) {
    const url = trimUrl(match[0]);
    if (url.length <= 'https://'.length) continue;
    out += escapeRun(text.slice(last, match.index), last === 0);
    out += `<${url}>`;
    last = match.index + url.length;
  }
  return out + escapeRun(text.slice(last), last === 0);
}

/** Escape literal text for use inside generated inline Markdown (no verification). */
export function escapeInlineText(text, atStart = false) {
  const out = escapeLine(String(text));
  return atStart ? out : out.replace(/^\\([#+=-])/, '$1').replace(/^(\d{1,9})\\([.)])/, '$1$2');
}

/** Render one line of literal text as inline Markdown, proving it parses back unchanged. */
export function inlineMarkdown(value, label = 'text') {
  const text = String(value).trim();
  if (/[\r\n\0]/.test(text)) throw new Error(`${label}: multi-line or binary text needs a block renderer`);
  const out = escapeLine(text);
  verifyLiteral(out, text, label);
  return out;
}

/**
 * Render multi-line literal text as Markdown paragraphs. Blank lines separate
 * paragraphs; single newlines become hard breaks. Line-edge whitespace and
 * repeated blank lines are normalized; every character of text is retained.
 */
export function literalBlock(value, label = 'text') {
  const text = String(value).replace(/\r\n?/g, '\n');
  if (text.includes('\0')) throw new Error(`${label}: binary text`);
  const paragraphs = text.split(/\n[ \t]*\n/).map((p) => p.split('\n').map((line) => line.trim()).filter(Boolean)).filter((p) => p.length);
  const out = paragraphs.map((lines) => lines.map(escapeLine).join('\\\n')).join('\n\n');
  verifyLiteral(out, paragraphs.map((lines) => lines.join('\n')).join('\n\n'), label);
  return out;
}

/** Inline code: for templates and identifiers that must not become links. */
export function codeSpan(value) {
  const text = String(value);
  if (/[\r\n]/.test(text)) throw new Error('Inline code cannot span lines');
  const ticks = '`'.repeat(Math.max(1, ...Array.from(text.matchAll(/`+/g), (m) => m[0].length + 1)));
  const pad = /^`|`$/.test(text) || (/^ /.test(text) && / $/.test(text)) ? ' ' : '';
  return `${ticks}${pad}${text}${pad}${ticks}`;
}

export const isMultiline = (value) => typeof value === 'string' && /\n/.test(value.trim());
