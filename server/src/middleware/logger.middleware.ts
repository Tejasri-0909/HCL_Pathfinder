import morgan from 'morgan';
import { logger } from '../utils/logger';
import { env } from '../config/env';

const stream = {
  write: (message: string) => logger.http(message.trim()),
};

/**
 * HTTP request logger middleware using morgan and winston.
 */
export const httpLogger = morgan(
  env.NODE_ENV === 'development' ? 'dev' : 'combined',
  { stream }
);
