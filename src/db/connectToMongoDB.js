import mongoose from 'mongoose';

import { logger } from '../middlewares/logger.js';

export const connectToMongoDB = async () => {
  const mongoUrl = process.env.MONGO_URL;

  if (!mongoUrl) {
    throw new Error('MONGO_URL is not defined');
  }

  for (const model of Object.values(mongoose.models)) {
    model.on('index', (error) => {
      if (error) {
        logger.logger.error(
          { model: model.modelName, errorCode: error.code },
          'Failed to create MongoDB indexes',
        );
      }
    });
  }

  await mongoose.connect(mongoUrl);
};
