import mongoose from 'mongoose';
import { Article } from '../../models/article.js';

const RECOMMENDED_LIMIT = 3;

export const getRecommendedArticles = async (req, res, next) => {
  try {
    const { articleId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(articleId)) {
      return res.status(400).json({
        message: 'Некоректний формат ідентифікатора статті',
      });
    }

    const currentArticle = await Article.findById(articleId);

    if (!currentArticle) {
      return res.status(404).json({
        message: 'Статтю не знайдено',
      });
    }

    const filter = { _id: { $ne: currentArticle._id } };

    if (currentArticle.category) {
      filter.category = currentArticle.category;
    }

    let recommended = await Article.find(filter)
      .populate('ownerId', 'name')
      .populate('category', 'name')
      .limit(RECOMMENDED_LIMIT);

    // Якщо за категорією статей менше ліміту — додано інші популярні/свіжі
    if (recommended.length < RECOMMENDED_LIMIT) {
      const existingIds = [
        currentArticle._id,
        ...recommended.map((item) => item._id),
      ];

      const extraArticles = await Article.find({
        _id: { $nin: existingIds },
      })
        .populate('ownerId', 'name')
        .populate('category', 'name')
        .limit(RECOMMENDED_LIMIT - recommended.length);

      recommended = [...recommended, ...extraArticles];
    }

    return res.status(200).json(recommended);
  } catch (error) {
    return next(error);
  }
};
