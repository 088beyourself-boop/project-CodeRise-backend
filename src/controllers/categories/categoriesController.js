import { getAllCategoriesFromDb } from '../../services/index.js';

export const fetchCategoriesController = async (req, res) => {
  const allCategories = await getAllCategoriesFromDb();

  res.status(200).json(allCategories);
};
