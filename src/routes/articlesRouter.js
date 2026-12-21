import { Router } from 'express';
import {
  getArticleById,
  getRecommendedArticles,
} from '../controllers/articles/index.js';

import { celebrate } from 'celebrate';

import { getArticles, createArticle } from '../controllers/index.js';
import { uploadImage, authenticate } from '../middlewares/index.js';
import {
  getArticlesSchema,
  createArticleSchema,
} from '../validations/index.js';

export const articlesRouter = Router();

articlesRouter.get('/', celebrate(getArticlesSchema), getArticles);
articlesRouter.get('/:articleId', getArticleById);
articlesRouter.get('/:articleId/recommended', getRecommendedArticles);

articlesRouter.post(
  '/',
  authenticate,
  uploadImage,
  celebrate(createArticleSchema),
  createArticle,
);
