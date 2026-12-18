import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { errors } from 'celebrate';

import { connectToMongoDB } from './db/connectToMongoDB.js';
import {
  errorHandler,
  notFoundHandler,
} from './middlewares/index.js';
import {
  articlesRouter,
  authRouter,
  categoriesRouter,
  usersRouter,
} from './routes/index.js';

const PORT = Number(process.env.PORT) || 3000;
const FRONTEND_DOMAIN = process.env.FRONTEND_DOMAIN;

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: FRONTEND_DOMAIN,
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
app.use('/api/articles', articlesRouter);
app.use('/api/categories', categoriesRouter);

app.use(notFoundHandler);
app.use(errors());
app.use(errorHandler);

const startServer = async () => {
  await connectToMongoDB();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error('Failed to start the server:', error.message);
  process.exit(1);
});
