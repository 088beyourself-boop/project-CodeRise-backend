import { Router } from 'express';
import { celebrate } from 'celebrate';
import {
  loginUser,
  refreshUserSession,
  registerUser,
} from '../controllers/index.js';
import { loginUserSchema, registerUserSchema } from '../validations/index.js';

export const authRouter = Router();

authRouter.post('/register', celebrate(registerUserSchema), registerUser);
authRouter.post('/login', celebrate(loginUserSchema), loginUser);
authRouter.post('/refresh', refreshUserSession);
