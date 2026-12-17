import { test, expect } from '@playwright/test';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const pillars = ['p01-app-qa-ia', 'p02-api-contratos', 'p03-legado-robot', 'p04-poc-ia'];

test('hub: README cita os quatro pilares p01-p04', () => {
  const readme = readFileSync(join(process.cwd(), 'README.md'), 'utf8');
  for (const p of pillars) expect(readme, `README cita ${p}`).toContain(p);
});

for (const p of pillars) {
  test(`hub: ${p}/README.md existe e não está vazio`, () => {
    const abs = join(process.cwd(), p, 'README.md');
    expect(existsSync(abs)).toBe(true);
    expect(statSync(abs).size).toBeGreaterThan(0);
  });
}

test('hub: LICENSE MIT presente', () => {
  const lic = readFileSync(join(process.cwd(), 'LICENSE'), 'utf8');
  expect(lic).toContain('MIT License');
});
