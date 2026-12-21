import { Router } from 'express';
import { celebrate } from 'celebrate';

import { getArticles, createArticle } from '../controllers/index.js';
import { uploadImage, authenticate } from '../middlewares/index.js';
import {
  getArticlesSchema,
  createArticleSchema,
} from '../validations/index.js';

export const articlesRouter = Router();

articlesRouter.get('/', celebrate(getArticlesSchema), getArticles);

articlesRouter.post(
  '/',
  authenticate,
  uploadImage,
  celebrate(createArticleSchema),
  createArticle,
);
