import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import { errors } from 'celebrate';

import { connectToMongoDB } from './db/connectToMongoDB.js';
import { errorHandler, notFoundHandler } from './middlewares/index.js';
import {
  articlesRouter,
  authRouter,
  categoriesRouter,
  usersRouter,
} from './routes/index.js';

const PORT = Number(process.env.PORT) || 3000;
const FRONTEND_DOMAINS = (process.env.FRONTEND_DOMAIN ?? '')
  .split(',')
  .map((domain) => domain.trim())
  .filter(Boolean);

const app = express();

app.use(logger('combined'));
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || FRONTEND_DOMAINS.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error('Origin is not allowed by CORS'));
    },
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.get('/health', (_request, response) => {
  response.status(200).json({ status: 'ok' });
});

app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
app.use('/api/articles', articlesRouter);
app.use('/api/categories', categoriesRouter);

app.use(notFoundHandler);
app.use(errors());
app.use(errorHandler);

const startServer = async () => {
  await connectToMongoDB();

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error('Failed to start the server:', error.message);
  process.exit(1);
});
