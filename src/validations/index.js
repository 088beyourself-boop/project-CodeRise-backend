import { Joi, Segments } from 'celebrate';
import { isObjectIdOrHexString } from 'mongoose';

export const registerUserSchema = {
  [Segments.BODY]: Joi.object({
    name: Joi.string().trim().max(32).required(),
    email: Joi.string().trim().lowercase().email().max(64).required(),
    password: Joi.string().min(8).max(128).required(),
  }),
};

export const loginUserSchema = {
  [Segments.BODY]: Joi.object({
    email: Joi.string().trim().lowercase().email().required(),
    password: Joi.string().required(),
  }),
};

export { createArticleSchema } from './articlesValidation.js';

export const getAuthorsSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    perPage: Joi.number().integer().min(1).max(100).default(12),
  }),
};

export const getProfileArticlesSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    perPage: Joi.number().integer().min(1).max(100).default(10),
  }),
};
export const getArticlesSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    perPage: Joi.number().integer().min(1).max(100).default(9),
    category: Joi.string().hex().length(24),
    type: Joi.string().valid('popular'),
  }),
};

export const getAuthorProfileSchema = {
  [Segments.PARAMS]: Joi.object({
    userId: Joi.string().trim().hex().length(24).required(),
  }),
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    perPage: Joi.number().integer().min(1).max(100).default(12),
  }),
};

export const articleIdSchema = {
  [Segments.PARAMS]: Joi.object({
    articleId: Joi.string()
      .custom((value, helpers) => {
        if (!isObjectIdOrHexString(value)) {
          return helpers.message({
            custom: 'Invalid article ID',
          });
        }

        return value;
      })
      .required(),
  }),
};
