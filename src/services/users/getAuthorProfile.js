import createHttpError from 'http-errors';
import { User, Article } from '../../models/index.js';

export const getAuthorProfile = async ({ userId, page, perPage }) => {
  const user = await User.findById(userId).select('name avatarUrl').lean();

  if (!user) {
    throw createHttpError(404, 'User not found');
  }

  const [articles, totalItems] = await Promise.all([
    Article.find({ ownerId: userId })
      .populate('ownerId', 'name')
      .populate('category', 'name')
      .sort({ date: -1, _id: -1 })
      .skip((page - 1) * perPage)
      .limit(perPage)
      .lean(),
    Article.countDocuments({ ownerId: userId }),
  ]);

  const totalPages = Math.ceil(totalItems / perPage);

  return {
    user: {
      _id: user._id,
      name: user.name,
      avatarUrl: user.avatarUrl ?? null,
      articlesAmount: totalItems,
    },
    articles: {
      data: articles,
      page,
      perPage,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
};
