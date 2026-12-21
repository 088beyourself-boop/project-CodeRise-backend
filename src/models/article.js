import { model, Schema } from 'mongoose';

const articleSchema = new Schema({}, { strict: false, timestamps: true });

export const Article = model('Article', articleSchema, 'articles');
