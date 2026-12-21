import { Router } from 'express';
import {
  getArticleById,
  getRecommendedArticles,
} from '../controllers/articles/index.js';

export const articlesRouter = Router();

articlesRouter.get('/:articleId', getArticleById);
articlesRouter.get('/:articleId/recommended', getRecommendedArticles);
