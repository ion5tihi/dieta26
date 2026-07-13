import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

function normalizeBase(base: string) {
  const withLeadingSlash = base.startsWith('/') ? base : `/${base}`;
  return withLeadingSlash.endsWith('/')
    ? withLeadingSlash
    : `${withLeadingSlash}/`;
}

export default defineConfig(({ command, isPreview }) => {
  const base = normalizeBase(
    process.env.VITE_BASE_PATH ??
      (command === 'build' || isPreview ? '/dieta26/' : '/'),
  );

  return {
    base,
    plugins: [
      react(),
      VitePWA({
        registerType: 'prompt',
        injectRegister: null,
        includeAssets: [
          'favicon.png',
          'icons/pwa-192x192.png',
          'icons/pwa-512x512.png',
          'icons/pwa-maskable-512x512.png',
        ],
        manifest: {
          name: 'DIETA26',
          short_name: 'DIETA26',
          description: 'Україномовний довідник лікувальних режимів харчування.',
          lang: 'uk',
          display: 'standalone',
          orientation: 'portrait-primary',
          theme_color: '#245c43',
          background_color: '#f6f7f4',
          start_url: base,
          scope: base,
          icons: [
            {
              src: `${base}icons/pwa-192x192.png`,
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: `${base}icons/pwa-512x512.png`,
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: `${base}icons/pwa-maskable-512x512.png`,
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          cleanupOutdatedCaches: true,
          globPatterns: ['**/*.{js,css,html}'],
          navigateFallback: 'index.html',
          runtimeCaching: [],
        },
      }),
    ],
  };
});
