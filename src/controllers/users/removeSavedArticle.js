import { removeSavedArticle as removeSavedArticleService } from '../../services/index.js';

export const removeSavedArticle = async (req, res) => {
  const userId = req.user._id;
  const { articleId } = req.params;

  const result = await removeSavedArticleService({ userId, articleId });

  res.status(200).json(result);
};
