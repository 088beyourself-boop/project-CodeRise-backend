import { model, Schema } from 'mongoose';

const articleSchema = new Schema(
  {
    title: { type: String, trim: true, required: true },
    article: { type: String, trim: true, required: true },
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    rate: { type: Number, default: 0 },
    img: { type: String, required: true },
    ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: String, required: true },
  },
  {
    versionKey: false,
  },
);

export const Article = model('Article', articleSchema, 'articles');
