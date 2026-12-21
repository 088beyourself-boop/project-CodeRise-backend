import { getArticles as getArticlesService } from '../../services/index.js';

export const getArticles = async (req, res) => {
  const { page, perPage, category, type } = req.query;
  const result = await getArticlesService({ page, perPage, category, type });

  res.status(200).json(result);
};
