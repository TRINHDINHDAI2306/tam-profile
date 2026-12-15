import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // Cho phép mở qua tunnel (Cloudflare / ngrok) để xem từ xa.
  // Hai trang: trang profile (/) và trang nghe thử nhạc cưới (/nhac/).
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        nhac: fileURLToPath(new URL('./nhac/index.html', import.meta.url)),
      },
    },
  },
  server: { allowedHosts: ['.trycloudflare.com', '.ngrok-free.app'] },
  preview: { allowedHosts: ['.trycloudflare.com', '.ngrok-free.app'] },
});
