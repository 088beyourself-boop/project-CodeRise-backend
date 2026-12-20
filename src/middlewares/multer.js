import multer from 'multer';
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
    if (err?.code === 'LIMIT_FILE_SIZE') {
      return next(createHttpError(400, 'Image must be up to 1MB'));
    }
    next(err);
  });
};
