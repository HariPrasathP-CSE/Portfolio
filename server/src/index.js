import 'dotenv/config';
import { pathToFileURL } from 'node:url';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { corsOptions } from './config/corsOptions.js';
import connectDB from './config/db.js';
import { globalErrorHandler, notFoundHandler } from './middleware/errorHandler.js';
import contactRoutes from './routes/contactRoutes.js';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);

  app.use(helmet());
  app.use(cors(corsOptions));
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  app.use('/api/contact', contactRoutes);

  app.use(notFoundHandler);
  app.use(globalErrorHandler);

  return app;
}

export const app = createApp();

export async function startServer() {
  await connectDB();

  const port = Number(process.env.PORT) || 5000;
  return app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

const isEntrypoint =
  process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url;

if (isEntrypoint) {
  startServer();
}
