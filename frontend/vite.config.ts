import { defineConfig } from 'vitest/config'; // Import defineConfig for type-safe configuration.
import react from '@vitejs/plugin-react'; // Import the official React plugin for Vite.

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()], // Use the React plugin, which enables features like Fast Refresh.
  server: {
    // This section configures the development server.
    proxy: {
      // This is the key configuration for connecting our frontend dev server to our backend API.
      // Any request from the frontend starting with '/api' will be forwarded to the backend server.
      '/api': {
        target: 'http://localhost:4000', // The address of our backend server (running in Docker).
        changeOrigin: true, // This is necessary for virtual hosted sites.
        secure: false, // Don't verify SSL certificate (useful for development).
      },
    },
  },
  test: {
    // This section configures Vitest, our testing framework.
    globals: true, // Makes Vitest's APIs (like `describe`, `it`, `expect`) available globally, like Jest.
    environment: 'jsdom', // Sets up a JSDOM environment to simulate a browser for testing React components.
    setupFiles: './src/setupTests.tsx', // A file to run before each test file. Useful for global setup.
  },
});
