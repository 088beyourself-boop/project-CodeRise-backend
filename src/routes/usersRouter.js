import { Router } from 'express';

import { getCurrentUser } from '../controllers/index.js';
import { authenticate } from '../middlewares/index.js';

export const usersRouter = Router();

usersRouter.get('/current', authenticate, getCurrentUser);
