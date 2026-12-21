import { Article } from '../../models/index.js';

export const getArticles = async ({ page, perPage, category, type }) => {
  const filter = category ? { category } : {};

  // date в модели строка, поэтому "новые первыми" считаем по _id
  const sort = type === 'popular' ? { rate: -1, _id: -1 } : { _id: -1 };

  const [articles, totalItems] = await Promise.all([
    Article.find(filter)
      .select('_id title article img category ownerId rate date')
      .populate('ownerId', 'name')
      .populate('category', 'name')
      .sort(sort)
      .skip((page - 1) * perPage)
      .limit(perPage)
      .lean(),
    Article.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(totalItems / perPage);

  return {
    data: articles,
    page,
    perPage,
    totalItems,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
};
