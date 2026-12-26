import { getSavedArticles } from '../../services/articles/getSavedArticles.js';

export const getSavedArticlesController = async (req, res) => {
  const { page = 1, perPage = 10 } = req.query;
  const savedArticles = req.user.savedArticles;
  const result = await getSavedArticles(
    savedArticles,
    Number(page),
    Number(perPage),
  );
  res.status(200).json(result);
};
