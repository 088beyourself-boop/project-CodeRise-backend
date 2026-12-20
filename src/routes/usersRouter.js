import { Router } from 'express';
import { celebrate } from 'celebrate';

import { getAuthors, getCurrentUser } from '../controllers/index.js';
import { authenticate } from '../middlewares/index.js';
import { getAuthorsSchema } from '../validations/index.js';

export const usersRouter = Router();

usersRouter.get('/', celebrate(getAuthorsSchema), getAuthors);
usersRouter.get('/current', authenticate, getCurrentUser);
