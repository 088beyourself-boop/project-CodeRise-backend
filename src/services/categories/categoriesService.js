import { Category } from '../../models/index.js';

export const getAllCategoriesFromDb = async () => {
  const categoriesList = await Category.find().lean();
  return categoriesList;
};
