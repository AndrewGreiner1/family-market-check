import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative asset paths work on GitHub project pages and on a local preview.
export default defineConfig({
  plugins: [react()],
  base: './',
});
