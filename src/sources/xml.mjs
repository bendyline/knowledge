// A small, strict XML parser for structured source files (the CWE catalog and
// CodeQL query help). It supports elements, attributes, text, CDATA, comments,
// processing instructions, and a DOCTYPE without an internal subset. Only the
// five predefined entities and numeric character references are decoded;
// nothing external is ever resolved. Malformed input is rejected.

import { parseFragment } from 'parse5';

const NAME = /^[A-Za-z_][\w.:-]*/;
const ENTITIES = { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'" };
// Formats whose DTD declares the HTML entity set (CodeQL's qhelp) may opt in.
const htmlEntities = new Map();
function htmlEntity(ref) {
  if (!/^[A-Za-z][A-Za-z0-9]{1,31}$/.test(ref)) return undefined;
  if (!htmlEntities.has(ref)) {
    const node = parseFragment(`&${ref};`).childNodes[0];
    htmlEntities.set(ref, node?.nodeName === '#text' && node.value !== `&${ref};` ? node.value : undefined);
  }
  return htmlEntities.get(ref);
}

function decode(text, fail, options) {
  return text.replace(/&([^;\s&]*);?/g, (match, ref) => {
    if (!match.endsWith(';')) fail(`bare ampersand in "${match}"`);
    if (ENTITIES[ref]) return ENTITIES[ref];
    if (options.htmlEntities && htmlEntity(ref) !== undefined) return htmlEntity(ref);
    const numeric = /^#(?:x([0-9a-f]+)|(\d+))$/i.exec(ref);
    if (!numeric) fail(`undeclared entity &${ref};`);
    const code = numeric[1] ? parseInt(numeric[1], 16) : Number(numeric[2]);
    if (!(code === 9 || code === 10 || code === 13 || (code >= 0x20 && code <= 0xd7ff) || (code >= 0xe000 && code <= 0x10ffff && (code < 0xfffe || code > 0xffff)))) fail(`invalid character reference &${ref};`);
    return String.fromCodePoint(code);
  });
}

export function parseXml(input, label = 'XML', options = {}) {
  const text = String(input).replace(/^﻿/, '');
  let i = 0;
  const fail = (message) => { throw new Error(`${label}: ${message} (offset ${i})`); };
  const root = { name: '#document', attrs: {}, children: [] };
  const stack = [root];
  const top = () => stack.at(-1);
  const pushText = (value) => { if (value) top().children.push(decode(value, fail, options)); };
  while (i < text.length) {
    const lt = text.indexOf('<', i);
    if (lt < 0) { pushText(text.slice(i)); break; }
    pushText(text.slice(i, lt));
    i = lt;
    if (text.startsWith('<!--', i)) {
      const end = text.indexOf('-->', i + 4);
      if (end < 0) fail('unterminated comment');
      i = end + 3;
    } else if (text.startsWith('<![CDATA[', i)) {
      const end = text.indexOf(']]>', i + 9);
      if (end < 0) fail('unterminated CDATA');
      top().children.push(text.slice(i + 9, end));
      i = end + 3;
    } else if (text.startsWith('<?', i)) {
      const end = text.indexOf('?>', i + 2);
      if (end < 0) fail('unterminated processing instruction');
      i = end + 2;
    } else if (text.startsWith('<!DOCTYPE', i)) {
      const end = text.indexOf('>', i);
      if (end < 0) fail('unterminated DOCTYPE');
      if (text.slice(i, end).includes('[')) fail('internal DTD subsets are not supported');
      i = end + 1;
    } else if (text[i + 1] === '/') {
      const end = text.indexOf('>', i);
      if (end < 0) fail('unterminated end tag');
      const name = text.slice(i + 2, end).trim();
      const node = stack.pop();
      if (!node || node === root || node.name !== name) fail(`mismatched </${name}>`);
      i = end + 1;
    } else {
      const name = NAME.exec(text.slice(i + 1, i + 200))?.[0];
      if (!name) fail('invalid start tag');
      const node = { name, attrs: {}, children: [] };
      i += 1 + name.length;
      for (;;) {
        while (/\s/.test(text[i] ?? '')) i++;
        if (text.startsWith('/>', i)) { i += 2; top().children.push(node); break; }
        if (text[i] === '>') { i++; top().children.push(node); stack.push(node); break; }
        const attr = NAME.exec(text.slice(i, i + 200))?.[0];
        if (!attr) fail(`invalid attribute in <${name}>`);
        i += attr.length;
        while (/\s/.test(text[i] ?? '')) i++;
        if (text[i] !== '=') fail(`attribute ${attr} needs a value`);
        i++;
        while (/\s/.test(text[i] ?? '')) i++;
        const quote = text[i];
        if (quote !== '"' && quote !== "'") fail(`attribute ${attr} value must be quoted`);
        const end = text.indexOf(quote, i + 1);
        if (end < 0) fail(`unterminated attribute ${attr}`);
        if (Object.hasOwn(node.attrs, attr)) fail(`duplicate attribute ${attr}`);
        node.attrs[attr] = decode(text.slice(i + 1, end), fail, options);
        i = end + 1;
      }
    }
  }
  if (stack.length !== 1) fail(`unclosed <${top().name}>`);
  const elements = root.children.filter((c) => typeof c !== 'string');
  if (elements.length !== 1 || root.children.some((c) => typeof c === 'string' && c.trim())) fail('expected exactly one root element');
  return elements[0];
}

export const localName = (node) => node.name.replace(/^[^:]+:/, '');
export const elements = (node, name) => (node?.children ?? []).filter((c) => typeof c !== 'string' && (!name || localName(c) === name));
export const element = (node, name) => elements(node, name)[0];
export function textContent(node) {
  if (typeof node === 'string') return node;
  return (node?.children ?? []).map(textContent).join('');
}
