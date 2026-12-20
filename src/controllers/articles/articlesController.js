import createHttpError from 'http-errors';
import { Article } from '../../models/index.js';
import { saveFileToCloudinary } from '../../utils/saveFileToCloudinary.js';

export const createArticle = async (req, res) => {
  if (!req.file) {
    throw createHttpError(400, 'No file');
  }

  const { title, article, category } = req.body;
  const uploadResult = await saveFileToCloudinary(req.file.buffer);

  const createdArticle = await Article.create({
    title,
    article,
    category,
    img: uploadResult.secure_url,
    author: req.user._id,
  });

  res.status(201).json(createdArticle);
};
