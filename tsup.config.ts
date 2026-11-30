import { defineConfig } from 'tsup';
import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

export default defineConfig([
  {
    entry: { index: 'src/index.tsx' },
    format: ['esm', 'cjs'],
    dts: true,
    sourcemap: false,
    clean: false,
    external: ['react', 'react-dom', 'next-themes'],
    banner: {
      js: "'use client';",
    },
    onSuccess: async () => {
      mkdirSync(resolve(process.cwd(), 'dist'), { recursive: true });
      copyFileSync(
        resolve(process.cwd(), 'src/style.css'),
        resolve(process.cwd(), 'dist/style.css')
      );
    },
  },
  {
    entry: { server: 'src/server.ts' },
    format: ['esm', 'cjs'],
    dts: true,
    sourcemap: false,
    clean: false,
    external: ['react', 'react-dom', 'next-themes'],
  },
]);
