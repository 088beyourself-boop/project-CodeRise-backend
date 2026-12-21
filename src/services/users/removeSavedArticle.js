import createHttpError from 'http-errors';
import mongoose from 'mongoose';

import { Article, User } from '../../models/index.js';

export const removeSavedArticle = async ({ userId, articleId }) => {
  return mongoose.connection.transaction(async (session) => {
    const user = await User.findById(userId)
      .select('savedArticles')
      .session(session);

    if (!user) {
      throw createHttpError(404, 'User not found');
    }

    const isSaved = user.savedArticles.some((id) => id.equals(articleId));

    if (!isSaved) {
      return { savedArticles: user.savedArticles };
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $pull: { savedArticles: articleId } },
      { returnDocument: 'after', session },
    ).select('savedArticles');

    await Article.updateOne(
      {
        _id: articleId,
        ownerId: { $ne: userId },
        rate: { $gt: 0 },
      },
      { $inc: { rate: -1 } },
      { session },
    );

    return { savedArticles: updatedUser.savedArticles };
  });
};
