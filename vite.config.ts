import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'node:path';

// Deployed to GitHub Pages at https://developersharif.github.io/me/
export default defineConfig(({ command, isPreview }) => ({
  plugins: [vue()],
  base: command === 'build' || isPreview ? '/me/' : '/',
  server: { port: 5173 },
  resolve: {
    alias: { '@': path.resolve(__dirname, 'src') },
  },
  build: {
    target: 'es2020',
  },
}));
