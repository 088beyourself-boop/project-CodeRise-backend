import mongoose from 'mongoose';
import { Article } from '../../models/article.js';

export const getArticleById = async (req, res, next) => {
  try {
    const { articleId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(articleId)) {
      return res.status(400).json({
        message: 'Некоректний формат ідентифікатора статті',
      });
    }

    const article = await Article.findById(articleId)
      .populate('ownerId', 'name')
      .populate('category', 'name');

    if (!article) {
      return res.status(404).json({
        message: 'Статтю не знайдено',
      });
    }

    return res.status(200).json(article);
  } catch (error) {
    return next(error);
  }
};
