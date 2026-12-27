import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * Copy dist/index.html -> dist/404.html sau khi build
 * giúp GitHub Pages hỗ trợ làm mới trang (F5) ở mọi đường dẫn React Router.
 */
function ghPagesSpaFallback() {
  return {
    name: 'gh-pages-spa-fallback',
    closeBundle() {
      const distDir = resolve(__dirname, 'dist');
      const indexHtml = resolve(distDir, 'index.html');
      const notFoundHtml = resolve(distDir, '404.html');
      if (existsSync(indexHtml)) {
        copyFileSync(indexHtml, notFoundHtml);
      }
    }
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), ghPagesSpaFallback()]
});
