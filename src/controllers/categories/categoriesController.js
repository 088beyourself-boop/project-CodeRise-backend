import { findCategories } from '../../services/index.js';

export const getCategories = async (_request, response) => {
  const categories = await findCategories();

  response.status(200).json(categories);
};
