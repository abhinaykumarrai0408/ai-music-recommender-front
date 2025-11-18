import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
    server: {
    port: 3000,        // 👉 Run Vite on http://localhost:3000
    host: true,        // optional: allow network access
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
