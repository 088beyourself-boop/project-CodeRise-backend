import { getAuthorProfile as getAuthorProfileService } from '../../services/index.js';

export const getAuthorProfile = async (req, res) => {
  const { userId } = req.params;
  const { page, perPage } = req.query;
  const result = await getAuthorProfileService({ userId, page, perPage });

  res.status(200).json(result);
};
