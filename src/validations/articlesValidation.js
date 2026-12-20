import { Joi, Segments } from 'celebrate';
import { isValidObjectId } from 'mongoose';

const objectIdValidator = (value, helpers) => {
  return isValidObjectId(value) ? value : helpers.message('Invalid id format');
};

export const createArticleSchema = {
  [Segments.BODY]: Joi.object({
    title: Joi.string().min(2).max(40).required(),
    article: Joi.string().min(12).max(3000).required(),
    category: Joi.string().custom(objectIdValidator).required(),
  }),
};
