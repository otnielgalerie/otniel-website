// Convertit les maquettes .dc.html (canevas de design) en composants React.
// Usage : node scripts/convert.mjs <dossier des .dc.html>
import fs from 'node:fs';
import path from 'node:path';
import { parseDocument } from 'htmlparser2';

const SRC = process.argv[2] || 'design';
const OUT = 'components/pages';
fs.mkdirSync(OUT, { recursive: true });

const ROUTES = {
  Main: '/', Boutique: '/boutique', Produit: '/produit', Paiement: '/panier',
  Actualites: '/actualites', Artiste: '/artiste', Contact: '/contact',
  Photographie: '/photographie', Admin: '/admin'
};

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const TABLEISH = new Set(['table', 'thead', 'tbody', 'tfoot', 'tr', 'colgroup', 'select']);
const ATTR = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', autocomplete: 'autoComplete',
  inputmode: 'inputMode', maxlength: 'maxLength', minlength: 'minLength', crossorigin: 'crossOrigin', srcset: 'srcSet',
  colspan: 'colSpan', rowspan: 'rowSpan', enterkeyhint: 'enterKeyHint', autofocus: 'autoFocus', spellcheck: 'spellCheck',
  contenteditable: 'contentEditable', referrerpolicy: 'referrerPolicy', playsinline: 'playsInline', novalidate: 'noValidate',
  datetime: 'dateTime', fetchpriority: 'fetchPriority', 'xlink:href': 'xlinkHref', 'xml:space': 'xmlSpace', allowfullscreen: 'allowFullScreen',
  viewbox: 'viewBox', preserveaspectratio: 'preserveAspectRatio'
};
const BOOL = new Set(['readOnly', 'disabled', 'checked', 'selected', 'hidden', 'required', 'multiple', 'autoFocus', 'playsInline', 'muted', 'autoPlay', 'loop', 'open', 'noValidate', 'allowFullScreen', 'defer', 'async']);

const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;

function expr(p, scope) {
  p = p.trim();
  if (/^(true|false|null|undefined)$/.test(p) || /^-?\d+(\.\d+)?$/.test(p) || /^(['"]).*\1$/.test(p)) return p;
  const parts = p.split('.');
  const root = parts[0];
  const head = scope.has(root) ? root : 'V.' + root;
  return head + parts.slice(1).map((x) => '?.' + x).join('');
}

function interp(str, scope) {
  // retourne une expression JS (chaîne) pour une valeur qui peut contenir des {{ }}
  const m = str.match(/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/);
  if (m) return { whole: true, js: expr(m[1], scope) };
  if (!HOLE.test(str)) { HOLE.lastIndex = 0; return { whole: false, js: JSON.stringify(str), literal: true }; }
  HOLE.lastIndex = 0;
  let out = '`', last = 0;
  str.replace(HOLE, (all, e, idx) => {
    out += str.slice(last, idx).replace(/[`\\$]/g, (c) => '\\' + c) + '${' + expr(e, scope) + ' ?? ""}';
    last = idx + all.length;
  });
  out += str.slice(last).replace(/[`\\$]/g, (c) => '\\' + c) + '`';
  return { whole: false, js: out };
}

function splitDecls(s) {
  const out = []; let depth = 0, cur = '', q = null;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { cur += c; if (c === q) q = null; continue; }
    if (c === '"' || c === "'") { q = c; cur += c; continue; }
    if (c === '(') depth++;
    if (c === ')') depth--;
    if (c === '{' && s[i + 1] === '{') { const j = s.indexOf('}}', i); cur += s.slice(i, j + 2); i = j + 1; continue; }
    if (c === ';' && depth === 0) { out.push(cur); cur = ''; continue; }
    cur += c;
  }
  if (cur.trim()) out.push(cur);
  return out;
}

function styleObj(s, scope) {
  const props = [];
  for (const d of splitDecls(s)) {
    const k = d.indexOf(':');
    if (k < 0) continue;
    let prop = d.slice(0, k).trim();
    const val = d.slice(k + 1).trim();
    if (!prop) continue;
    let key;
    if (prop.startsWith('--')) key = JSON.stringify(prop);
    else { if (prop.startsWith('-webkit-')) prop = 'Webkit-' + prop.slice(8); key = camel(prop); }
    const v = interp(val, scope);
    props.push(key + ': ' + (v.whole ? v.js : v.js));
  }
  return '{{' + props.join(', ') + '}}';
}

// Classes "mobile" déduites du style en ligne (voir app/mobile.css)
function mobileClasses(style) {
  const s = style.replace(/\s+/g, ' ');
  const c = [];
  const g = s.match(/grid-template-columns: ?([^;]+)/);
  if (g && !/auto-fi(ll|t)/.test(g[1]) && !/\{\{/.test(g[1]) && !/^auto /.test(g[1].trim())) c.push(/repeat\(4/.test(g[1]) ? 'm-g2' : 'm-g1');
  const p = s.match(/(?:^|;) ?padding: ?(\d+)(?:px)? (\d+)px/);
  if (p && +p[2] >= 28) c.push('m-px');
  if (p && +p[1] >= 72) c.push('m-py');
  const f = s.match(/font-size: ?clamp\((\d+)px/);
  if (f) { const n = +f[1]; if (n >= 52) c.push('m-h1'); else if (n >= 36) c.push('m-h2'); else if (n >= 26) c.push('m-h3'); }
  const gp = s.match(/(?:^|;) ?gap: ?(\d+)px(?: (\d+)px)?/);
  if (gp && (+gp[1] >= 48 || +(gp[2] || 0) >= 48)) c.push('m-gap');
  if (/(?:^|;) ?(?:min-)?width: ?(3[4-9]\d|[4-9]\d\d|\d{4})px/.test(s)) c.push('m-w');
  return c;
}

function attrs(el, scope) {
  const out = [];
  const tag = el.name;
  if (el.attribs && el.attribs.style) {
    let mc = mobileClasses(el.attribs.style);
    if (el.attribs.role === 'tablist' || el.attribs.role === 'radiogroup') mc = mc.filter((x) => x !== 'm-g1');
    if (mc.length) el.attribs.class = ((el.attribs.class || '') + ' ' + mc.join(' ')).trim();
  }
  for (const [rawName, rawVal] of Object.entries(el.attribs || {})) {
    let name = rawName;
    if (name.startsWith('hint-')) continue;
    if (name === 'style') { out.push('style=' + styleObj(rawVal, scope)); continue; }
    if (ATTR[name.toLowerCase()]) name = ATTR[name.toLowerCase()];
    else if (/^on[a-z]/.test(name)) name = name; // déjà en camelCase dans la source
    else if (!name.startsWith('aria-') && !name.startsWith('data-') && name.includes('-')) name = camel(name);
    if (name === 'value' && (tag === 'input' || tag === 'textarea') && !rawVal.includes('{{')) name = 'defaultValue';
    if (name === 'checked' && !rawVal.includes('{{')) name = 'defaultChecked';
    if (rawVal === '' && (BOOL.has(name) || name === 'defaultChecked')) { out.push(name); continue; }
    const v = interp(rawVal, scope);
    if (v.literal) out.push(name + '=' + v.js);
    else out.push(name + '={' + v.js + '}');
  }
  return out.length ? ' ' + out.join(' ') : '';
}

function textNode(t, scope, parentTag) {
  if (!t.trim()) {
    if (TABLEISH.has(parentTag)) return '';
    return '{" "}';
  }
  HOLE.lastIndex = 0;
  if (!HOLE.test(t)) { HOLE.lastIndex = 0; return '{' + JSON.stringify(t) + '}'; }
  HOLE.lastIndex = 0;
  let out = '', last = 0;
  t.replace(HOLE, (all, e, idx) => {
    if (idx > last) out += '{' + JSON.stringify(t.slice(last, idx)) + '}';
    out += '{' + expr(e, scope) + '}';
    last = idx + all.length;
  });
  if (last < t.length) out += '{' + JSON.stringify(t.slice(last)) + '}';
  return out;
}

let loopId = 0;
function children(nodes, scope, parentTag) {
  return nodes.map((n) => node(n, scope, parentTag)).join('');
}

function node(n, scope, parentTag) {
  if (n.type === 'text') return textNode(n.data, scope, parentTag);
  if (n.type === 'comment' || n.type === 'directive') return '';
  if (n.type === 'script' || n.type === 'style') {
    if (n.name === 'style') return '<style dangerouslySetInnerHTML={{__html: ' + JSON.stringify(n.children.map((c) => c.data).join('')) + '}} />';
    return '';
  }
  if (n.type !== 'tag') return '';
  const tag = n.name;
  if (tag === 'helmet') return '';
  if (tag === 'sc-for') {
    const list = interp(n.attribs.list, scope).js;
    const as = n.attribs.as || 'item';
    const inner = new Set(scope); inner.add(as); inner.add('$index');
    return '{(' + list + ' || []).map((' + as + ', $index) => (<React.Fragment key={$index}>' + children(n.children, inner, parentTag) + '</React.Fragment>))}';
  }
  if (tag === 'sc-if') {
    const cond = interp(n.attribs.value, scope).js;
    return '{' + cond + ' ? (<React.Fragment>' + children(n.children, scope, parentTag) + '</React.Fragment>) : null}';
  }
  const a = attrs(n, scope);
  if (VOID.has(tag)) return '<' + tag + a + ' />';
  if (tag === 'textarea') {
    // une textarea n'a pas d'enfant en React
    return '<textarea' + a + ' />';
  }
  return '<' + tag + a + '>' + children(n.children, scope, tag) + '</' + tag + '>';
}

function convert(file) {
  const base = path.basename(file, '.dc.html');
  let src = fs.readFileSync(file, 'utf8');
  src = src.replace(/\b(Main|Boutique|Produit|Paiement|Actualites|Artiste|Contact|Photographie|Admin)\.dc\.html(#?)/g, (all, n, hash) => {
    const r = ROUTES[n];
    return hash ? (r === '/' ? '/#' : r + '#') : r;
  });
  src = src.split('/_blob/').join('/img/');
  const sIdx = src.indexOf('data-dc-script');
  const sStart = src.indexOf('>', sIdx) + 1;
  const sEnd = src.indexOf('</script>', sStart);
  const script = src.slice(sStart, sEnd);
  const xs = src.indexOf('<x-dc>');
  const xe = src.indexOf('</x-dc>');
  const tpl = src.slice(xs + 6, xe);
  const doc = parseDocument(tpl, { lowerCaseAttributeNames: false, lowerCaseTags: true, recognizeSelfClosing: true, decodeEntities: true });
  let helmetCss = '';
  const helmet = doc.children.find((c) => c.type === 'tag' && c.name === 'helmet');
  if (helmet) {
    for (const c of helmet.children) if (c.name === 'style') helmetCss += c.children.map((x) => x.data).join('');
  }
  const body = doc.children.filter((c) => !(c.type === 'tag' && c.name === 'helmet'));
  const jsx = children(body, new Set(), 'div').replace(/^(\{" "\})+|(\{" "\})+$/g, '');
  const out = `'use client';
/* Fichier généré par scripts/convert.mjs à partir de design/${base}.dc.html */
import React from 'react';
import DCLogic from '../../lib/dclogic';
import * as og from '../../lib/og';
import { adminDb, uploadPhoto } from '../../lib/admin';

const CSS = ${JSON.stringify(helmetCss)};

${script.trim()}

Component.prototype.template = function (V) {
  return (<React.Fragment><style dangerouslySetInnerHTML={{ __html: CSS }} />${jsx}</React.Fragment>);
};

export default Component;
`;
  fs.writeFileSync(path.join(OUT, base + '.jsx'), out);
  console.log('ok', base);
}

for (const f of fs.readdirSync(SRC)) if (f.endsWith('.dc.html') && f !== 'Produit.dc.html') convert(path.join(SRC, f));
