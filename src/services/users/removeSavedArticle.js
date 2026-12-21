import createHttpError from 'http-errors';
import { User } from '../../models/index.js';

export const removeSavedArticle = async ({ userId, articleId }) => {
  const user = await User.findByIdAndUpdate(
    userId,
    {
      $pull: { savedArticles: articleId },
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
