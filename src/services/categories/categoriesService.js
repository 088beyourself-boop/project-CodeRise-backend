import { Category } from '../../models/index.js';

export const findCategories = async () => Category.find().lean();
