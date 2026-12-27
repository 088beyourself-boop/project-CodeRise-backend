import { Router } from 'express';
import { fetchCategoriesController } from '../controllers/index.js';

export const categoriesRouter = Router();

categoriesRouter.get('/', fetchCategoriesController);
