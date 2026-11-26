import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import apiRouter from './routes.ts';
import { initDb } from './db.ts';

// Global error handlers to log and prevent unexpected process termination
process.on('uncaughtException', (err) => {
  console.error('[Server UncaughtException]', err.message, err.stack);
});
process.on('unhandledRejection', (reason) => {
  console.error('[Server UnhandledRejection]', reason);
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

// Middlewares
app.use(cors());
app.use(express.json());

// Initialize MySQL database connection & automatic table bootstrapping
initDb().catch((err) => {
  console.error('[Server] Database initialization failed:', err);
});

// Mount all backend API routes under /api
app.use('/api', apiRouter);

// Serve static assets from public/
const publicDir = path.resolve(ROOT_DIR, 'public');
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));
}

// Global Express error handler
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[Server Express Error]', err);
  if (!res.headersSent) {
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// Full-stack Vite dev middleware or production static serving
async function startServer() {
  if (!isProd) {
    try {
      const { createServer } = await import('vite');
      const vite = await createServer({
        server: { middlewareMode: true, port: PORT },
        appType: 'spa',
        root: ROOT_DIR,
      });
      app.use(vite.middlewares);
      console.log('[Server] Vite middleware mounted in development mode');
    } catch (err) {
      console.error('[Server] Failed to mount Vite middleware:', err);
    }
  } else {
    // Production: serve built static files from dist/
    const distPath = path.resolve(ROOT_DIR, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.resolve(distPath, 'index.html'));
      });
      console.log('[Server] Production static files mounted from dist/');
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] Farming Assistance Platform running at http://0.0.0.0:${PORT}`);
  });

  // Keep the process alive
  await new Promise(() => {});
}

startServer().catch((err) => {
  console.error('[Server] Startup error:', err);
  process.exit(1);
});

export default app;
