/**
 * Generates a URL-safe slug from text.
 */
export const generateSlug = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
};

/**
 * Applies pagination to a Mongoose query.
 */
export const paginate = (query: any, page: number, limit: number) => {
  const skip = (page - 1) * limit;
  return query.skip(skip).limit(limit);
};

/**
 * Parses sort parameters for Mongoose query.
 */
export const parseSort = (sort?: string, order?: string): any => {
  if (!sort) return { createdAt: -1 };
  const sortOrder = order === 'asc' ? 1 : -1;
  return { [sort]: sortOrder };
};
