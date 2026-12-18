import { model, Schema } from 'mongoose';

const articleSchema = new Schema({});

export const Article = model('Article', articleSchema, 'articles');
