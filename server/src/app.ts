import { fileURLToPath } from 'node:url';
import express from 'express';

const builtPages = fileURLToPath(new URL('../../client/dist', import.meta.url));

// Kept apart from index.ts so that tests can start the app on their own port.
export function createApp() {
  const app = express();

  app.get('/api/health', (_request, response) => {
    response.json({ status: 'ok' });
  });

  app.use(express.static(builtPages));

  return app;
}
