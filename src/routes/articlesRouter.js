import { Router } from 'express';
import { celebrate } from 'celebrate';
import { createArticle } from '../controllers/index.js';
import { uploadImage, authenticate } from '../middlewares/index.js';
import { createArticleSchema } from '../validations/index.js';

export const articlesRouter = Router();

articlesRouter.post(
  '/',
  authenticate,
  uploadImage,
  celebrate(createArticleSchema),
  createArticle,
);
