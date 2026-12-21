import { Router } from 'express';
import { getCategories } from '../controllers/index.js';

export const categoriesRouter = Router();

categoriesRouter.get('/', getCategories);
