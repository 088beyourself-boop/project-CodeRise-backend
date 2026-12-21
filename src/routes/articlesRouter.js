import { Router } from 'express';
import { celebrate } from 'celebrate';

import { getArticles } from '../controllers/index.js';
import { getArticlesSchema } from '../validations/index.js';

export const articlesRouter = Router();

articlesRouter.get('/', celebrate(getArticlesSchema), getArticles);
