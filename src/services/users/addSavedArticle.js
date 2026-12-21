import createHttpError from 'http-errors';
import { Article, User } from '../../models/index.js';

export const addSavedArticle = async ({ userId, articleId }) => {
  const article = await Article.exists({ _id: articleId });

  if (!article) {
    throw createHttpError(404, 'Article not found');
  }

  const user = await User.findByIdAndUpdate(
    userId,
    {
      $addToSet: { savedArticles: articleId },
    },
    {
      returnDocument: 'after',
    },
  ).select('savedArticles');

  if (!user) {
    throw createHttpError(404, 'User not found');
  }

  return {
    savedArticles: user.savedArticles,
  };
};
