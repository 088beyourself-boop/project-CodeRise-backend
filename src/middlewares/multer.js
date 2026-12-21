import multer, { MulterError } from 'multer';
import createHttpError from 'http-errors';

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(createHttpError(400, 'Only images allowed'));
    }
  },
});

export const uploadImage = (req, res, next) => {
  upload.single('img')(req, res, (err) => {
    if (!err) {
      return next();
    }

    if (err instanceof MulterError) {
      switch (err.code) {
        case 'LIMIT_FILE_SIZE':
          return next(createHttpError(400, 'Image must be up to 1MB'));
        case 'LIMIT_UNEXPECTED_FILE':
          return next(
            createHttpError(
              400,
              'Invalid file field or too many files. Expected a single file in "img"',
            ),
          );
        default:
          return next(createHttpError(400, err.message));
      }
    }

    return next(err);
  });
};
