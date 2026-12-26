import { getMyArticles } from '../../services/articles/getMyArticles.js';

export const getMyArticlesController = async (req, res) => {
  const { page = 1, perPage = 10 } = req.query;
  const userId = req.user._id;
  const result = await getMyArticles(userId, Number(page), Number(perPage));
  res.status(200).json(result);
};
