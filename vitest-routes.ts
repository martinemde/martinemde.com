import { createRequire } from 'node:module';
import type { TestProject } from 'vitest/node';

// Kit populates $app/manifest in its dev server hook, not in Vitest's workers.
export default async function setup(project: TestProject) {
  // Keep Vite's config imports out of Vitest's module runner.
  const { createServer }: typeof import('vite') = createRequire(import.meta.url)('vite');
  const server = await createServer({ server: { middlewareMode: true } });
  try {
    const { routes } = await server.ssrLoadModule('$app/manifest');
    project.provide('routes', routes);
  } finally {
    await server.close();
  }
}
