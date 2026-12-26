import { Article } from '../../models/article.js';

export const getSavedArticles = async (
  savedArticles,
  page = 1,
  perPage = 10,
) => {
  const skip = (page - 1) * perPage;
  const filter = {
    _id: { $in: savedArticles },
  };
  const [totalItems, articles] = await Promise.all([
    Article.countDocuments(filter),
    Article.find(filter)
      .select('_id title article img category ownerId rate date')
      .populate('ownerId', 'name')
      .populate('category', 'name')
      .sort({ _id: -1 })
      .skip(skip)
      .limit(perPage)
      .lean(),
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
