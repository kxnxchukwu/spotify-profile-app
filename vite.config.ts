import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Spotify no longer accepts `localhost` redirect URIs, only the loopback IP.
// Serving on 127.0.0.1 keeps the dev origin and the registered redirect URI in sync.
export default defineConfig({
  plugins: [react()],
  server: { host: '127.0.0.1', port: 5173, strictPort: true },
  preview: { host: '127.0.0.1', port: 4173, strictPort: true },
});
