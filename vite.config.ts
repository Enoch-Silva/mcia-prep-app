import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Dois modos de build, ambos 100% offline:
//   npm run build          -> dist/ como PWA (instalável, com service worker e cache offline)
//   npm run build:offline  -> dist-offline/index.html num único ficheiro (abre com duplo clique, sem servidor)
export default defineConfig(({ mode }) => {
  const single = mode === 'single';
  return {
    base: './',
    publicDir: single ? false : 'public',
    plugins: [
      react(),
      single
        ? viteSingleFile()
        : VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['apple-touch-icon.png'],
            manifest: {
              name: 'Integration Architect Prep',
              short_name: 'IA Prep',
              description: 'Preparação offline para o exame Salesforce Certified MuleSoft Integration Architect',
              lang: 'pt',
              theme_color: '#2457F5',
              background_color: '#ffffff',
              display: 'standalone',
              start_url: './',
              scope: './',
              icons: [
                { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
                { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
                { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
              ],
            },
            workbox: {
              globPatterns: ['**/*.{js,css,html,png,svg,woff2,json}'],
              navigateFallback: 'index.html',
            },
          }),
    ],
    build: {
      outDir: single ? 'dist-offline' : 'dist',
      emptyOutDir: true,
    },
  };
});
