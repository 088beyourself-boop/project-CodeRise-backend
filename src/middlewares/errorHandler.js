export const errorHandler = (error, _req, res, _next) => {
  const status = error.status ?? error.statusCode ?? 500;
  const message = status === 500 ? 'Internal Server Error' : error.message;

  res.status(status).json({ message });
};
