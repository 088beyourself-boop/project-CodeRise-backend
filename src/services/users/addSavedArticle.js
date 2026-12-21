import createHttpError from 'http-errors';
import mongoose from 'mongoose';

import { Article, User } from '../../models/index.js';

export const addSavedArticle = async ({ userId, articleId }) => {
  return mongoose.connection.transaction(async (session) => {
    const article = await Article.findById(articleId)
      .select('ownerId')
      .session(session);

    if (!article) {
      throw createHttpError(404, 'Article not found');
    }

    const user = await User.findById(userId)
      .select('savedArticles')
      .session(session);

    if (!user) {
      throw createHttpError(404, 'User not found');
    }

    const isSaved = user.savedArticles.some((id) => id.equals(articleId));

    if (isSaved) {
      return { savedArticles: user.savedArticles };
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $addToSet: { savedArticles: articleId } },
      { returnDocument: 'after', session },
    ).select('savedArticles');

    if (!article.ownerId.equals(userId)) {
      await Article.updateOne(
        { _id: articleId },
        { $inc: { rate: 1 } },
        { session },
      );
    }

    return { savedArticles: updatedUser.savedArticles };
  });
};
