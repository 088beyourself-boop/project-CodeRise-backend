import { Router } from 'express';
import { celebrate } from 'celebrate';

import {
  getAuthors,
  getCurrentUser,
  getMyArticlesController,
  getSavedArticlesController,
  getAuthorProfile,
} from '../controllers/index.js';
import { authenticate } from '../middlewares/index.js';
import {
  getAuthorsSchema,
  getProfileArticlesSchema,
  getAuthorProfileSchema,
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

usersRouter.get(
  '/:userId',
  celebrate(getAuthorProfileSchema),
  getAuthorProfile,
);
