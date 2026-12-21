import createHttpError from 'http-errors';
import { Article, Category } from '../../models/index.js';
import {
  saveFileToCloudinary,
  deleteFileFromCloudinary,
} from '../../utils/saveFileToCloudinary.js';

export const createArticle = async (req, res) => {
  if (!req.file) {
    throw createHttpError(400, 'No file');
  }

  const { title, article, category } = req.body;

  const categoryExists = await Category.findById(category);
  if (!categoryExists) {
    throw createHttpError(400, 'Category not found');
  }

  const uploadResult = await saveFileToCloudinary(req.file.buffer);

  try {
    const createdArticle = await Article.create({
      title,
      article,
      category,
      img: uploadResult.secure_url,
      ownerId: req.user._id,
      date: new Date().toISOString().slice(0, 10),
    });

    res.status(201).json(createdArticle);
  } catch (error) {
    try {
      await deleteFileFromCloudinary(uploadResult.public_id);
    } catch (cleanupError) {
      console.error('Failed to cleanup Cloudinary asset:', cleanupError);
    }
    throw error;
  }
};
