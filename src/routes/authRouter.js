import { Router } from 'express';
import { celebrate } from 'celebrate';
import {
  loginUser,
  refreshUserSession,
  registerUser,
  logoutUser,
} from '../controllers/index.js';
import { loginUserSchema, registerUserSchema } from '../validations/index.js';
import { authenticate } from '../middlewares/index.js';

export const authRouter = Router();

authRouter.post('/register', celebrate(registerUserSchema), registerUser);
authRouter.post('/login', celebrate(loginUserSchema), loginUser);
authRouter.post('/refresh', refreshUserSession);
authRouter.post('/logout', authenticate, logoutUser);
