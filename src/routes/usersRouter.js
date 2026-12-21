import { Router } from 'express';
import { celebrate } from 'celebrate';

import {
  getAuthors,
  getCurrentUser,
  getAuthorProfile,
} from '../controllers/index.js';
import { authenticate } from '../middlewares/index.js';
import {
  getAuthorsSchema,
  getAuthorProfileSchema,
} from '../validations/index.js';

export const usersRouter = Router();

usersRouter.get('/', celebrate(getAuthorsSchema), getAuthors);
usersRouter.get('/current', authenticate, getCurrentUser);
usersRouter.get(
  '/:userId',
  celebrate(getAuthorProfileSchema),
  getAuthorProfile,
);
