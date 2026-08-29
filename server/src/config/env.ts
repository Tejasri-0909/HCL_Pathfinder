import dotenv from 'dotenv';
import path from 'path';

// Load .env from the project root (3 levels up from server/src/config)
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
// Fallback if running from root CWD
dotenv.config();

const getEnv = (key: string, defaultValue?: string): string => {
  const value = process.env[key] || defaultValue;
  if (value === undefined) {
    throw new Error(`Environment variable ${key} is missing`);
  }
  return value;
};

export const env = {
  NODE_ENV: getEnv('NODE_ENV', 'development'),
  PORT: parseInt(getEnv('PORT', '5000'), 10),
  MONGODB_URI: getEnv('MONGODB_URI', 'mongodb+srv://kuruvatejasriganga_db_user:hclamp123@cluster0.umarunn.mongodb.net/?appName=Cluster0'),
  MONGODB_DATABASE: getEnv('MONGODB_DATABASE', 'HCL_Pathfinder'),
  JWT_ACCESS_SECRET: getEnv('JWT_ACCESS_SECRET', 'access_secret_default'),
  JWT_REFRESH_SECRET: getEnv('JWT_REFRESH_SECRET', 'refresh_secret_default'),
  JWT_ACCESS_EXPIRY: getEnv('JWT_ACCESS_EXPIRY', '15m'),
  JWT_REFRESH_EXPIRY: getEnv('JWT_REFRESH_EXPIRY', '7d'),
  BCRYPT_SALT_ROUNDS: parseInt(getEnv('BCRYPT_SALT_ROUNDS', '12'), 10),
  CORS_ORIGIN: getEnv('CORS_ORIGIN', 'http://localhost:5173'),
  AI_PROVIDER: getEnv('AI_PROVIDER', 'builtin'),
  OPENAI_API_KEY: getEnv('OPENAI_API_KEY', ''),
  CUSTOM_AI_ENDPOINT: getEnv('CUSTOM_AI_ENDPOINT', ''),
  RATE_LIMIT_WINDOW_MS: parseInt(getEnv('RATE_LIMIT_WINDOW_MS', '900000'), 10), // 15 mins
  RATE_LIMIT_MAX_REQUESTS: parseInt(getEnv('RATE_LIMIT_MAX_REQUESTS', '100'), 10),
  LOG_LEVEL: getEnv('LOG_LEVEL', 'info')
};

export default env;
