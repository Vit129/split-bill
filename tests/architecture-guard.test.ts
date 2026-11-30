// Enforces the layer rules in ARCHITECTURE.md by scanning src/ with comments stripped.
// Every message names the fix. The negative controls prove the scanner really reports a violation.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, sep } from 'node:path';
import { STRINGS } from '../src/strings/th.ts';
import { BRANDS } from '../src/config/brands.ts';
import { BILL_PRESETS } from '../src/config/bill-presets.ts';

const STRINGS_FILE = 'src/strings/th.ts';
const COLORS_FILE = 'src/config/colors.ts';
const TYPOGRAPHY_FILE = 'src/config/typography.ts';

// Blanks comments (keeping newlines so line numbers stay right) and leaves string contents alone.
// shortcut: a regex literal that contains a quote or backtick can confuse this; upgrade to the TypeScript scanner if one appears.
export function stripComments(src: string, css = false): string {
  let out = '';
  let i = 0;
  const modes: { depth: number }[] = []; // one entry per open `${ ... }` inside a template
  let inTemplate = false;
  const blank = (s: string): string => s.replace(/[^\n]/g, ' ');
  while (i < src.length) {
    const c = src[i] as string;
    const next = src[i + 1];
    if (inTemplate) {
      if (c === '\\') { out += src.slice(i, i + 2); i += 2; continue; }
      if (c === '`') { inTemplate = false; out += c; i += 1; continue; }
      if (c === '$' && next === '{') { modes.push({ depth: 0 }); inTemplate = false; out += '${'; i += 2; continue; }
      out += c; i += 1; continue;
    }
    if (c === '/' && next === '*') {
      const end = src.indexOf('*/', i + 2);
      const stop = end === -1 ? src.length : end + 2;
      out += blank(src.slice(i, stop)); i = stop; continue;
    }
    if (!css && c === '/' && next === '/') {
      const end = src.indexOf('\n', i);
      const stop = end === -1 ? src.length : end;
      out += blank(src.slice(i, stop)); i = stop; continue;
    }
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < src.length && src[j] !== c && src[j] !== '\n') j += src[j] === '\\' ? 2 : 1;
      out += src.slice(i, j + 1); i = j + 1; continue;
    }
    if (!css && c === '`') { inTemplate = true; out += c; i += 1; continue; }
    if (!css && c === '{') { const m = modes[modes.length - 1]; if (m) m.depth += 1; }
    if (!css && c === '}') {
      const m = modes[modes.length - 1];
      if (m && m.depth === 0) { modes.pop(); inTemplate = true; out += c; i += 1; continue; }
      if (m) m.depth -= 1;
    }
    out += c; i += 1;
  }
  return out;
}

const THAI = /[ก-ฺเ-๿]/; // U+0E3F (the baht sign) sits between the two ranges on purpose
const HEX = /#[0-9A-Fa-f]{3,8}\b/;
const FONT_SIZE = /font-size\s*:\s*[0-9]|fontSize\s*:\s*[0-9]/;
const LOGIC_FORBIDDEN = /\bdocument\.|\bwindow\.|\blocalStorage\b|\bfetch\(|\bRTCPeerConnection\b|from\s+['"][^'"]*\/(?:ui|integrations)\//;
const STRING_REF = /\bSTRINGS\.([A-Za-z0-9_]+)|\b(?:txt|fnStr|fn1)\(\s*'([A-Za-z0-9_]+)'/g;

export function scanSources(files: Record<string, string>, stringKeys: ReadonlySet<string>): string[] {
  const problems: string[] = [];
  for (const [path, raw] of Object.entries(files)) {
    const css = path.endsWith('.css');
    const lines = stripComments(raw, css).split('\n');
    lines.forEach((line, n) => {
      const at = `${path}:${n + 1}`;
      if (path !== STRINGS_FILE && THAI.test(line)) problems.push(`${at}: Thai text outside the translator; move this text to src/strings/th.ts and reference it by key`);
      if (path !== COLORS_FILE && HEX.test(line)) problems.push(`${at}: hex colour outside the colour config; move it to src/config/colors.ts and use the CSS variable`);
      if (path !== TYPOGRAPHY_FILE && FONT_SIZE.test(line)) problems.push(`${at}: numeric font size outside the typography config; move it to src/config/typography.ts and use var(--text-...)`);
      if (path.startsWith('src/logic/') && LOGIC_FORBIDDEN.test(line)) problems.push(`${at}: logic must not use the DOM, storage, network or import ui/integrations; move this code to src/ui/ or src/integrations/ and pass plain data in`);
      for (const m of line.matchAll(STRING_REF)) {
        const key = m[1] ?? m[2] ?? '';
        if (!stringKeys.has(key)) problems.push(`${at}: STRINGS key "${key}" does not exist; add it to src/strings/th.ts or fix the name`);
      }
    });
  }
  return problems;
}

const TEXT_KEY_FIELDS = new Set(['nameKey', 'descKey', 'subKey', 'noteKey', 'textKey']);

export function missingConfigKeys(brands: unknown, presets: unknown, stringKeys: ReadonlySet<string>): string[] {
  const problems: string[] = [];
  const walk = (node: unknown, trail: string): void => {
    if (Array.isArray(node)) node.forEach((x, i) => walk(x, `${trail}[${i}]`));
    else if (typeof node === 'object' && node !== null) {
      for (const [k, v] of Object.entries(node)) {
        if (TEXT_KEY_FIELDS.has(k) && typeof v === 'string' && !stringKeys.has(v)) {
          problems.push(`src/config/brands.ts ${trail}.${k}: "${v}" is not in STRINGS; add it to src/strings/th.ts`);
        } else walk(v, `${trail}.${k}`);
      }
    }
  };
  walk(brands, 'BRANDS');
  for (const [cat, list] of Object.entries(presets as Record<string, { key: string }[]>)) {
    for (const p of list) {
      if (!stringKeys.has(p.key)) problems.push(`src/config/bill-presets.ts ${cat}: "${p.key}" is not in STRINGS; add it to src/strings/th.ts`);
    }
  }
  return problems;
}

function readSrc(dir = 'src'): Record<string, string> {
  const out: Record<string, string> = {};
  for (const entry of readdirSync(dir, { recursive: true, encoding: 'utf8' })) {
    if (!/\.(ts|css)$/.test(entry)) continue;
    out[`${dir}/${entry.split(sep).join('/')}`] = readFileSync(join(dir, entry), 'utf8');
  }
  return out;
}

const KEYS: ReadonlySet<string> = new Set(Object.keys(STRINGS));

test('[BE-UT] architecture: src/ obeys the layer rules in ARCHITECTURE.md', () => {
  const files = readSrc();
  assert.ok(Object.keys(files).length > 10, 'the scan found the source files');
  assert.deepEqual(scanSources(files, KEYS), []);
});

test('[BE-UT] architecture: every brand and preset text key exists in STRINGS', () => {
  assert.deepEqual(missingConfigKeys(BRANDS, BILL_PRESETS, KEYS), []);
});

test('[BE-UT] architecture negative control: the scanner reports each kind of violation', () => {
  const bad = {
    'src/ui/bad.ts': [
      "const a = 'สวัสดี';",
      "const b = '#ff0000';",
      "const c = 'font-size: 14px';",
      'const d = STRINGS.NO_SUCH_KEY;',
      "// ภาษาไทยในคอมเมนต์ #fff font-size: 9px is fine",
      "const e = `${'฿'} 5 ฿`;",
      'const f = { fontSize: 12 };',
    ].join('\n'),
    'src/logic/bad.ts': "import { x } from '../ui/render.ts';\nconst y = document.title;\nfetch('x'); window.a; localStorage.b; new RTCPeerConnection();",
  };
  const problems = scanSources(bad, KEYS).join('\n');
  assert.match(problems, /bad\.ts:1: Thai text.*src\/strings\/th\.ts/);
  assert.match(problems, /bad\.ts:2: hex colour.*src\/config\/colors\.ts/);
  assert.match(problems, /bad\.ts:3: numeric font size.*src\/config\/typography\.ts/);
  assert.match(problems, /bad\.ts:4: STRINGS key "NO_SUCH_KEY"/);
  assert.match(problems, /src\/logic\/bad\.ts:1: logic must not/);
  assert.match(problems, /src\/logic\/bad\.ts:2: logic must not/);
  assert.match(problems, /src\/logic\/bad\.ts:3: logic must not/);
  assert.match(problems, /bad\.ts:7: numeric font size/);
  assert.ok(!/bad\.ts:5:/.test(problems), 'comments are ignored');
  assert.ok(!/bad\.ts:6:/.test(problems), 'the baht sign is allowed');
  assert.match(missingConfigKeys({ x: { nameKey: 'NOPE' } }, { food: [{ key: 'NOPE2' }] }, KEYS).join('\n'), /NOPE[\s\S]*NOPE2/);
});
