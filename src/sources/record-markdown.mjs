import { stringify } from 'yaml';
import { codeSpan, inlineMarkdown, isMultiline, literalBlock } from './markdown-text.mjs';

// Quote every string: YAML 1.1 readers turn bare No/Yes into booleans and bare dates into timestamps.
export const yaml = (data) => stringify(data, { lineWidth: 0, defaultStringType: 'QUOTE_DOUBLE', defaultKeyType: 'PLAIN' });
export const front = (data) => `---\n${yaml(Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined)))}---\n\n`;
export const table = (rows, header = ['Field', 'Value']) => [`| ${header.join(' | ')} |`, `| ${header.map(() => '---').join(' | ')} |`, ...rows.map((row) => `| ${row.join(' | ')} |`)].join('\n');
export const cweLink = (cwe) => (/^CWE-\d+$/.test(cwe) ? `[${cwe}](https://cwe.mitre.org/data/definitions/${cwe.slice(4)}.html)` : inlineMarkdown(cwe, 'CWE'));
// Newest first within a folder: dates (YYYY-MM-DD...) map to a descending int32 order.
export const newestFirst = (date) => 99999999 - Number(String(date).slice(0, 10).replaceAll('-', ''));
/** Run a render step, naming the source record in any error. */
export async function fromSource(label, render) {
  try { return await render(); } catch (error) { throw new Error(`${label}: ${error.message}`, { cause: error }); }
}
const compact = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && !(Array.isArray(v) && !v.length)));
export { compact };

// Lossless rendering of structured records. Feed renderers lay out the fields a
// reader needs first; every value they emit is recorded by JSON pointer. The
// generic renderer then writes all remaining values, and verify() fails the
// sync if any scalar (or empty container) of the source record was not emitted
// or explicitly declared equivalent to emitted text.

const escapePointer = (part) => String(part).replaceAll('~', '~0').replaceAll('/', '~1');
const unescapePointer = (part) => part.replaceAll('~1', '/').replaceAll('~0', '~');
export const ptr = (base, ...parts) => base + parts.map((p) => `/${escapePointer(p)}`).join('');
const isContainer = (v) => v !== null && typeof v === 'object';
const isEmpty = (v) => isContainer(v) && !Object.keys(v).length;

export function leafPointers(value, base = '', out = []) {
  if (isContainer(value) && !isEmpty(value)) for (const [key, child] of Object.entries(value)) leafPointers(child, ptr(base, key), out);
  else out.push(base);
  return out;
}

const humanize = (key) => {
  const words = String(key).replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1).toLowerCase() : String(key);
};

export class RecordView {
  constructor(record, label) {
    this.record = record; this.label = label; this.used = new Set(); this.equivalent = [];
  }
  get(pointer) {
    let value = this.record;
    for (const part of pointer.split('/').slice(1).map(unescapePointer)) {
      if (!isContainer(value) || !Object.hasOwn(value, part)) return undefined;
      value = value[part];
    }
    return value;
  }
  has(pointer) { return this.get(pointer) !== undefined; }
  /** Record that every value under pointer has been written to the document. */
  mark(pointer) { if (this.has(pointer)) for (const leaf of leafPointers(this.get(pointer), pointer)) this.used.add(leaf); }
  /** Record that a value is represented by other emitted text, with the reason. */
  same(pointer, reason) { this.mark(pointer); this.equivalent.push({ pointer, reason }); }
  unused(pointer) { return this.has(pointer) && leafPointers(this.get(pointer), pointer).some((leaf) => !this.used.has(leaf)); }
  scalar(value, pointer) {
    if (value === null) return 'null';
    if (typeof value === 'boolean' || typeof value === 'number') return String(value);
    if (Array.isArray(value) && !value.length) return '(none)';
    if (isEmpty(value)) return '(empty)';
    if (typeof value !== 'string') throw new Error(`${this.label}${pointer}: expected a scalar`);
    if (!value.trim()) return '(empty string)';
    const out = inlineMarkdown(value, `${this.label}${pointer}`);
    // Identifiers such as CPEs, purls, and paths read better as literal code than escaped text.
    return out !== value.trim() && !/\s/.test(value.trim()) && !out.startsWith('<http') ? codeSpan(value.trim()) : out;
  }
  /** One-line value for a table cell or list item; undefined when absent. */
  text(pointer) {
    const value = this.get(pointer);
    if (value === undefined) return undefined;
    const out = this.scalar(value, pointer);
    this.mark(pointer);
    return out;
  }
  /** Multi-line prose value as Markdown paragraphs. */
  block(pointer) {
    const value = this.get(pointer);
    if (value === undefined) return undefined;
    if (typeof value !== 'string') return this.text(pointer);
    this.mark(pointer);
    return value.trim() ? literalBlock(value, `${this.label}${pointer}`) : '(empty string)';
  }
  key(key, at) {
    const text = inlineMarkdown(key, `${this.label}${at} key`);
    return /[*_`]/.test(key) ? text : `**${text}**`;
  }
  /** Lines of a nested list for every unused value under pointer (optionally only some keys). */
  list(pointer, indent = '', only) {
    const value = this.get(pointer);
    const lines = [];
    const entries = Array.isArray(value) ? value.map((v, i) => [i, v]) : Object.entries(value);
    for (const [key, child] of entries) {
      const at = ptr(pointer, key);
      if ((only && !only.includes(key)) || !this.unused(at)) continue;
      const label = Array.isArray(value) ? '' : `${this.key(key, at)}: `;
      if (!isContainer(child) || isEmpty(child)) {
        if (!isMultiline(child)) { lines.push(`${indent}- ${label}${this.text(at)}`); continue; }
        lines.push(`${indent}- ${label || 'Text:'}`.trimEnd(), '');
        for (const line of this.block(at).split('\n')) lines.push(line ? `${indent}  ${line}` : '');
        lines.push('');
        continue;
      }
      // Arrays of objects: show an element's simple fields on its own line.
      if (Array.isArray(value)) {
        const simple = Object.entries(child).filter(([k, v]) => (!isContainer(v) || isEmpty(v)) && !isMultiline(v) && this.unused(ptr(at, k)));
        const head = simple.map(([k]) => `${this.key(k, ptr(at, k))}: ${this.text(ptr(at, k))}`).join('; ');
        lines.push(`${indent}- ${head || `Item ${Number(key) + 1}`}`);
        if (this.unused(at)) lines.push(...this.list(at, `${indent}  `));
      } else {
        lines.push(`${indent}- ${label.trimEnd()}`);
        lines.push(...this.list(at, `${indent}  `));
      }
    }
    return lines;
  }
  /** Sections for the unused fields under pointer, one heading per top-level key. */
  rest(pointer, level, { title, labels = {} } = {}) {
    if (!this.unused(pointer)) return '';
    const value = this.get(pointer);
    const out = title ? [`${'#'.repeat(level)} ${title}`] : [];
    const childLevel = title ? level + 1 : level;
    if (!isContainer(value) || isEmpty(value)) return [...out, isMultiline(value) ? this.block(pointer) : this.text(pointer)].join('\n\n');
    const tidy = (lines) => lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    const keys = Array.isArray(value) ? value.map((_, i) => i) : Object.keys(value);
    const nested = (key) => isContainer(value[key]) && !isEmpty(value[key]);
    // Simple fields of this object share one list; containers get headings.
    const simple = Array.isArray(value) ? [] : keys.filter((key) => !nested(key) && this.unused(ptr(pointer, key)));
    const sections = simple.length ? [tidy(this.list(pointer, '', simple))] : [];
    if (Array.isArray(value)) sections.push(tidy(this.list(pointer)));
    else for (const key of keys.filter(nested)) {
      const at = ptr(pointer, key);
      if (this.unused(at)) sections.push(`${'#'.repeat(childLevel)} ${labels[key] ?? humanize(key)}\n\n${tidy(this.list(at))}`);
    }
    return [...out, ...sections.filter(Boolean)].join('\n\n');
  }
  verify() {
    const missing = leafPointers(this.record).filter((leaf) => !this.used.has(leaf));
    if (missing.length) throw new Error(`${this.label}: rendering omitted ${missing.length} source values (first: ${missing[0]})`);
    return { values: this.used.size, equivalent: this.equivalent.length };
  }
}
