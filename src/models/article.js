import { model, Schema } from 'mongoose';

const articleSchema = new Schema(
  {
    title: { type: String, trim: true, required: true },
    article: { type: String, trim: true, required: true },
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    img: { type: String },
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Article = model('Article', articleSchema, 'articles');
