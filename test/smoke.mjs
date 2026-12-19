import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as plugin from '../lib/index.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let registered;
plugin.apply({ skills: { registerProvider(factory) { registered = factory({ signal: new AbortController().signal, invalidate() {} }); } } });
assert.equal(plugin.name, 'gongcheng-suanliang');
assert.deepEqual(plugin.inject, ['skills']);
assert.equal(registered.name, 'gongcheng-suanliang');
const list = await registered.list();
assert.equal(list.length, 1);
const [candidate] = list;
assert.equal(candidate.name, 'gongcheng-suanliang');
assert.equal(candidate.source, 'bundled');
assert.equal(candidate.rank, 600);
assert.equal(candidate.provider, 'gongcheng-suanliang');
assert.equal(candidate.resourceBase.kind, 'directory');
const loaded = await registered.get(candidate);
assert.equal(loaded.name, 'gongcheng-suanliang');
assert.match(loaded.content, /^# 建筑工程造价能力/m);
assert.match(loaded.content, /不编造|不编造价格|不编造、不填平/);
assert.equal(loaded.resourceBase.path, candidate.resourceBase.path);
for (const rel of ['SKILL.md', 'references/regional-sources.md', 'references/quality-gates.md']) {
  assert.ok((await fs.stat(path.join(loaded.resourceBase.path, rel))).isFile(), rel);
}
const pkg = JSON.parse(await fs.readFile(path.join(root, 'package.json'), 'utf8'));
assert.equal(pkg.name, 'dsh-gongcheng-suanliang');
assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml');
assert.match(pkg.engines.dsh, /^(\^|>=)/);
for (const rel of ['cordis.patch.yml', 'icon.svg', 'locale/zh.json', 'locale/en.json', 'README.md', 'README.en.md', 'LICENSE', 'SECURITY.md']) {
  assert.ok((await fs.stat(path.join(root, rel))).isFile(), rel);
}
for (const locale of ['zh', 'en']) {
  const data = JSON.parse(await fs.readFile(path.join(root, `locale/${locale}.json`), 'utf8'));
  assert.equal(typeof data.meta.title, 'string');
  assert.ok(data.meta.title.length > 3);
  assert.equal(typeof data.meta.description, 'string');
  assert.ok(data.meta.description.length > 30);
}
const svg = await fs.readFile(path.join(root, 'icon.svg'), 'utf8');
assert.match(svg, /^<svg[^>]+viewBox="0 0 36 36"/);
assert.ok(Buffer.byteLength(svg) < 256 * 1024);
assert.ok(!/<script|<foreignObject|<image|onload=/i.test(svg));
console.log(`PASS dsh-gongcheng-suanliang@${pkg.version}: provider, skill, references, locales and icon`);
