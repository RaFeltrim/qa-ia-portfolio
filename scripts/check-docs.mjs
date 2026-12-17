// Lint real do hub docs-only: valida estrutura p01-p04, LICENSE e links locais do README.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pillars = ['p01-app-qa-ia', 'p02-api-contratos', 'p03-legado-robot', 'p04-poc-ia'];
const errors = [];

function requireNonEmpty(rel) {
  const abs = join(root, rel);
  if (!existsSync(abs)) errors.push(`ausente: ${rel}`);
  else if (statSync(abs).size === 0) errors.push(`vazio: ${rel}`);
}

requireNonEmpty('README.md');
requireNonEmpty('LICENSE');
for (const p of pillars) requireNonEmpty(`${p}/README.md`);

if (existsSync(join(root, 'README.md'))) {
  const readme = readFileSync(join(root, 'README.md'), 'utf8');
  for (const p of pillars) {
    if (!readme.includes(p)) errors.push(`README.md não cita ${p}`);
  }
  // Links locais (relativos, sem http/mailto/#): destino tem de existir.
  for (const m of readme.matchAll(/\]\(([^)]+)\)/g)) {
    const target = m[1].trim().split('#')[0];
    if (!target || /^(https?:|mailto:)/.test(target)) continue;
    if (!existsSync(join(root, target))) errors.push(`link local quebrado no README.md: ${target}`);
  }
}
if (existsSync(join(root, 'LICENSE'))) {
  const lic = readFileSync(join(root, 'LICENSE'), 'utf8');
  if (!lic.includes('MIT License')) errors.push('LICENSE não é MIT');
}

if (errors.length) {
  console.error('check-docs FALHOU:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`check-docs OK: README, LICENSE MIT e ${pillars.length} pilares (p01-p04) presentes; links locais válidos.`);
