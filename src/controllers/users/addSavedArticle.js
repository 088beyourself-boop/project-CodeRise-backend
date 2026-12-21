import { addSavedArticle as addSavedArticleService } from '../../services/index.js';

export const addSavedArticle = async (req, res) => {
  const userId = req.user._id;
  const { articleId } = req.params;

  const result = await addSavedArticleService({ userId, articleId });

  res.status(200).json(result);
};
