import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // During development the pages and the server use different ports.
  server: { proxy: { '/api': 'http://localhost:3000' } },
});
