import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
  server: {
    host: true, // Allows custom local domains like portfolio.gokulraj and mobile Wi-Fi testing
  },
});
