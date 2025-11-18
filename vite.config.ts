import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'; // Import visualizer

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    visualizer({
      filename: './dist/stats.html', // Output file for the visualization
      open: false, // Do not open the report automatically
      gzipSize: true, // Show gzipped size
      brotliSize: true, // Show brotli size
    }),
  ],
})
