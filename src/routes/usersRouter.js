import { Router } from 'express';
import { celebrate } from 'celebrate';

import {
  getAuthors,
  getCurrentUser,
  getMyArticlesController,
  getSavedArticlesController,
  getAuthorProfile,
  addSavedArticle,
  removeSavedArticle,
} from '../controllers/index.js';
import { authenticate } from '../middlewares/index.js';
import {
  getAuthorsSchema,
  getProfileArticlesSchema,
  getAuthorProfileSchema,
  articleIdSchema,
} from '../validations/index.js';

export const usersRouter = Router();

usersRouter.get('/', celebrate(getAuthorsSchema), getAuthors);

usersRouter.get('/current', authenticate, getCurrentUser);

usersRouter.get(
  '/current/articles',
  authenticate,
  celebrate(getProfileArticlesSchema),
  getMyArticlesController,
);
usersRouter.get(
  '/current/saved-articles',
  authenticate,
  celebrate(getProfileArticlesSchema),
  getSavedArticlesController,
);
usersRouter.post(
  '/saved/:articleId',
  authenticate,
  celebrate(articleIdSchema),
  addSavedArticle,
);

usersRouter.delete(
  '/saved/:articleId',
  authenticate,
  celebrate(articleIdSchema),
  removeSavedArticle,
);

usersRouter.get(
  '/:userId',
  celebrate(getAuthorProfileSchema),
  getAuthorProfile,
);
