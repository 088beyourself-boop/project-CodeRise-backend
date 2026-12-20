import { getAuthors as getAuthorsService } from '../../services/index.js';

export const getAuthors = async (req, res) => {
  const { page, perPage } = req.query;
  const result = await getAuthorsService({ page, perPage });

  res.status(200).json(result);
};
