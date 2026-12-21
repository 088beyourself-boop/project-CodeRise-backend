import { Article } from '../../models/article.js';

export const getSavedArticles = async (
  savedArticles,
  page = 1,
  perPage = 10,
) => {
  const skip = (page - 1) * perPage;
  const filter ={
    _id: {$in: savedArticles},
  };
     const [totalArticles,articles] = await Promise.all([
        Article.countDocuments(filter),
        Article.find(filter).skip(skip).limit(perPage),
    ]);
const totalPages = Math.ceil(totalArticles / perPage);

return {
  page,
  perPage,
  totalArticles,
  totalPages,
  articles,
};

};