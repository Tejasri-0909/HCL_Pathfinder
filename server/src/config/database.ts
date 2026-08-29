import mongoose from 'mongoose';
import { env } from './env';
import { logger } from '../utils/logger';

/**
 * Connects to the MongoDB Atlas database using Mongoose.
 */
export const connectDatabase = async (): Promise<void> => {
  try {
    const connection = await mongoose.connect(env.MONGODB_URI, {
      dbName: env.MONGODB_DATABASE,
      serverSelectionTimeoutMS: 10000, // Timeout after 10s for Atlas cloud network
      socketTimeoutMS: 45000,
    });
    
    logger.info(`MongoDB connected to Atlas Cluster [Host: ${connection.connection.host}] [Database: ${connection.connection.name}]`);
    
    mongoose.connection.on('error', (err) => {
      logger.error('MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      logger.warn('MongoDB disconnected');
    });

  } catch (error) {
    logger.error('Failed to connect to MongoDB Atlas:', (error as Error).message);
    logger.warn('Server will continue running. Please check network IP whitelist or Atlas credentials.');
  }
};
