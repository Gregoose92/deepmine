import { defineConfig } from 'vite';

// Déploiement GitHub Pages : https://gregoose92.github.io/deepmine/
export default defineConfig({
  root: 'app',
  base: '/deepmine/',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
});
