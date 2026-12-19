/**
 * dsh-gongcheng-suanliang — zero-dependency packaged skill provider.
 *
 * Registers the bundled skill `gongcheng-suanliang` with DSH. The skill body
 * lives in ../skills/gongcheng-suanliang/SKILL.md and is read lazily. Relative
 * references resolve from that skill directory. No files are modified, no
 * network request is made, and no credentials are read by this provider.
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

export const PROVIDER_NAME = 'gongcheng-suanliang';
export const SKILL_URL = new URL('../skills/gongcheng-suanliang/SKILL.md', import.meta.url);
export const RESOURCE_BASE = Object.freeze({
  kind: 'directory',
  path: fileURLToPath(new URL('../skills/gongcheng-suanliang/', import.meta.url)),
});
export const INVOCATION = Object.freeze({ modelInvocable: true, userInvocable: true });
const PACKAGED_RANK = 600;
const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function yamlScalar(value) {
  const text = value.trim();
  if (text.startsWith('"') && text.endsWith('"')) {
    try { return JSON.parse(text); } catch { return text.slice(1, -1); }
  }
  if (text.startsWith("'") && text.endsWith("'")) return text.slice(1, -1).replace(/''/g, "'");
  return text;
}

/** Parse the simple single-line frontmatter used by the packaged skill. */
export function parseSkillSource(raw) {
  const text = raw.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const lines = text.split('\n');
  if (lines[0].trim() !== '---') return undefined;
  const end = lines.findIndex((line, i) => i > 0 && line.trim() === '---');
  if (end < 0) return undefined;
  const fields = {};
  for (const line of lines.slice(1, end)) {
    const m = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (m) fields[m[1]] = yamlScalar(m[2]);
  }
  if (!fields.name || !KEBAB.test(fields.name)) return undefined;
  if (!fields.description) return undefined;
  return {
    name: fields.name,
    description: fields.description,
    version: fields.version,
    invocation: INVOCATION,
    body: lines.slice(end + 1).join('\n').trim(),
  };
}

async function readSkill() {
  const skill = parseSkillSource(await readFile(SKILL_URL, 'utf8'));
  if (!skill) throw new Error(`${PROVIDER_NAME}: bundled SKILL.md has invalid frontmatter`);
  return skill;
}

function candidate(skill) {
  return {
    name: skill.name,
    description: skill.description,
    invocation: skill.invocation,
    provider: PROVIDER_NAME,
    source: 'bundled',
    resourceBase: RESOURCE_BASE,
    rank: PACKAGED_RANK,
    locator: SKILL_URL.href,
  };
}

const provider = {
  name: PROVIDER_NAME,
  async list() {
    return [candidate(await readSkill())];
  },
  async get(_candidate) {
    const skill = await readSkill();
    return {
      name: skill.name,
      description: skill.description,
      invocation: skill.invocation,
      provider: PROVIDER_NAME,
      source: 'bundled',
      resourceBase: RESOURCE_BASE,
      content: skill.body,
    };
  },
};

/** Cordis plugin name. */
export const name = 'gongcheng-suanliang';
/** Service required before the provider can register. */
export const inject = ['skills'];

/** Register the immutable packaged skill provider on the calling layer. */
export function apply(ctx) {
  ctx.skills.registerProvider(() => provider);
}
