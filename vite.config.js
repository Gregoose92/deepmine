import { defineConfig } from 'vite';

// Déploiement GitHub Pages : https://gregoose92.github.io/deepmine/
export default defineConfig({
  root: 'app',
  publicDir: 'public',
  base: '/deepmine/',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
});
