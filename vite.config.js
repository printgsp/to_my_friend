import { defineConfig } from 'vite';

// Bound to 0.0.0.0 so a phone on the same Wi-Fi can open the built gift.
export default defineConfig({
  base: './',
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: false,
    cors: true,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    strictPort: false,
    cors: true,
    allowedHosts: true,
  },
  // Compile down to older phone browsers too. The stylesheet is linked from
  // index.html, independently of the module bundle.
  build: { target: ['es2019', 'safari13'], cssTarget: 'safari13', outDir: 'dist' },
});
