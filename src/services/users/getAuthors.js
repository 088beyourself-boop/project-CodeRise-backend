import { User } from '../../models/index.js';

export const getAuthors = async ({ page, perPage }) => {
  const [authors, totalItems] = await Promise.all([
    User.find()
      .select('_id name avatarUrl articlesAmount')
      .sort({ _id: 1 })
      .skip((page - 1) * perPage)
      .limit(perPage)
      .lean(),
    User.countDocuments(),
  ]);

  const totalPages = Math.ceil(totalItems / perPage);

  return {
    data: authors.map(({ _id, name, avatarUrl, articlesAmount }) => ({
      _id,
      name,
      avatarUrl: avatarUrl ?? null,
      articlesAmount: articlesAmount ?? 0,
    })),
    page,
    perPage,
    totalItems,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
};
