import { APP_NAME } from '@sahayasetu/shared';
import { Router } from 'express';

export const healthRouter = Router();

healthRouter.get('/health', (_req, res) => {
  res.status(200).json({
    data: {
      status: 'ok',
      service: APP_NAME,
      timestamp: new Date().toISOString(),
    },
  });
});
