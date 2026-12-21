import { Joi, Segments } from 'celebrate';
import { isValidObjectId } from 'mongoose';

const objectIdValidator = (value, helpers) => {
  return isValidObjectId(value) ? value : helpers.message('Invalid id format');
};

export const createArticleSchema = {
  [Segments.BODY]: Joi.object({
    title: Joi.string().trim().min(2).max(40).required(),
    article: Joi.string().trim().min(12).max(3000).required(),
    category: Joi.string().trim().custom(objectIdValidator).required(),
  }),
};
