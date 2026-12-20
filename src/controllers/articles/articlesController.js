import createHttpError from 'http-errors';
import { Article } from '../../models/article.js';
import { saveFileToCloudinary } from '../../utils/saveFileToCloudinary.js';

export const createArticle = async (req, res, next) => {
  try {
    if (!req.file) {
      throw createHttpError(400, 'No file');
    }

    const { title, article, category } = req.body;
    const uploadResult = await saveFileToCloudinary(
      req.file.buffer,
      req.user._id,
    );
    const imgUrl =
      typeof uploadResult === 'string'
        ? uploadResult
        : uploadResult?.secure_url;

    const createdArticle = await Article.create({
      title,
      article,
      category,
      img: imgUrl,
      author: req.user._id,
    });

    res.status(201).json(createdArticle);
  } catch (error) {
    next(error);
  }
};
