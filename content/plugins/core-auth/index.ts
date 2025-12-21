import { add_action } from '../../../../src/core/event-bus';
import logger from '../../../../src/core/logger';
import express, { Express, Request, Response } from 'express';
import { registerUser, loginUser } from './auth.service';
import { authMiddleware, AuthenticatedRequest } from '../../../../src/middleware/auth.middleware';
import logger from '../../../../src/core/logger';
import postRouter from '../../../../src/admin/routes/post.router';

logger.info('Initializing Core Auth Plugin...');

add_action('system_routes_register', (app: Express) => {
  logger.debug('Core Auth plugin registering API routes.');
  
  // Public auth routes
  app.post('/api/auth/register', async (req: Request, res: Response) => {
    try {
      const { username, email, displayName, password } = req.body;
      if (!username || !email || !password) {
        return res.status(400).json({ message: 'Username, email, and password are required.' });
      }
      const user = await registerUser({ username, email, displayName: displayName || username, password });
      res.status(201).json({ message: 'User registered successfully.', user });
    } catch (error) {
      logger.error('Registration failed:', error);
      res.status(500).json({ message: 'An error occurred during registration.', error: error.message });
    }
  });

  app.post('/api/auth/login', async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
      }
      const result = await loginUser({ email, password });
      res.status(200).json(result);
    } catch (error) {
      logger.warn('Login failed:', error.message);
      res.status(401).json({ message: error.message });
    }
  });

  // Protected admin routes
  app.use('/api/admin/posts', authMiddleware, postRouter);
});


add_action('plugin_loaded_core-auth', () => {
    logger.info('Core Auth plugin has been successfully loaded.');
});
