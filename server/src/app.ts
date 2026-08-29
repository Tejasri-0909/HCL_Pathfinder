import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env';
import { corsOptions } from './config/cors';
import { connectDatabase } from './config/database';
import { errorHandler } from './middleware/errorHandler.middleware';
import { httpLogger } from './middleware/logger.middleware';
import { generalLimiter } from './middleware/rateLimiter.middleware';
import { logger } from './utils/logger';
import { ApiResponse } from './utils/ApiResponse';
import { ApiError } from './utils/ApiError';

// Routes
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import profileRoutes from './routes/profile.routes';
import goalRoutes from './routes/goal.routes';
import skillRoutes from './routes/skill.routes';
import courseRoutes from './routes/course.routes';
import projectRoutes from './routes/project.routes';
import recommendationRoutes from './routes/recommendation.routes';
import learningPathRoutes from './routes/learningPath.routes';
import progressRoutes from './routes/progress.routes';
import assessmentRoutes from './routes/assessment.routes';
import feedbackRoutes from './routes/feedback.routes';
import aiRoutes from './routes/ai.routes';
import adminRoutes from './routes/admin.routes';
import analyticsRoutes from './routes/analytics.routes';
import nextActionRoutes from './routes/nextAction.routes';
import learningPatternRoutes from './routes/learningPattern.routes';

const app = express();

// Middleware
app.use(helmet());
app.use(cors(corsOptions));
app.use(httpLogger);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(generalLimiter);

// Health check
app.get('/api/health', (req, res) => {
  ApiResponse.success(res, null, 'Server is healthy');
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/goals', goalRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/recommendations', recommendationRoutes);
app.use('/api/learning-paths', learningPathRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/assessments', assessmentRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/next-action', nextActionRoutes);
app.use('/api/learning-patterns', learningPatternRoutes);

// 404 handler
app.use('*', (req, res, next) => {
  next(ApiError.notFound(`Cannot find ${req.originalUrl} on this server`));
});

// Error handling middleware
app.use(errorHandler);

// Database connection and Server startup
const startServer = async () => {
  try {
    await connectDatabase();
    app.listen(env.PORT, () => {
      logger.info(`Server is running on port ${env.PORT} in ${env.NODE_ENV} mode`);
    });
  } catch (error) {
    logger.error('Error starting server', error);
    process.exit(1);
  }
};

if (require.main === module) {
  startServer();
}

export default app;
