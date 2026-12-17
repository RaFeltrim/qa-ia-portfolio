import { defineConfig } from '@playwright/test';

// Hub docs-only: sem página própria. Smoke valida estrutura/conteúdo do hub;
// reporter HTML alimenta o artefato playwright-report/ do workflow.
export default defineConfig({
  testDir: 'tests',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { trace: 'off' },
});
