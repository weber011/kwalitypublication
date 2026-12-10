import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import adminLoginHandler from './api/admin-login.js';
import leadsHandler from './api/leads.js';
import siteDataHandler from './api/site-data.js';

function localApiPlugin(): Plugin {
  return {
    name: 'kwality-local-api',
    configureServer(server) {
      server.middlewares.use('/api/admin-login', (req, res, next) => {
        void adminLoginHandler(req, res).catch(next);
      });
      server.middlewares.use('/api/leads', (req, res, next) => {
        void leadsHandler(req, res).catch(next);
      });
      server.middlewares.use('/api/site-data', (req, res, next) => {
        void siteDataHandler(req, res).catch(next);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApiPlugin()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
