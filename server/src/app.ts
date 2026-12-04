import type { PrismaClient } from '@prisma/client';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import type { AppEnv } from './config/env.js';
import { getPrismaClient } from './config/prisma.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { createPublicRateLimiter } from './middleware/rateLimit.js';
import { createAdminAuditRouter } from './routes/adminAudit.routes.js';
import { createAdminContentRouter } from './routes/adminContent.routes.js';
import { createAdminHelplineRouter } from './routes/adminHelpline.routes.js';
import { createAuthRouter } from './routes/auth.routes.js';
import { createAwarenessRouter } from './routes/awareness.routes.js';
import { healthRouter } from './routes/health.routes.js';
import { createHelplineRouter } from './routes/helpline.routes.js';
import { createTipRouter } from './routes/tip.routes.js';
import { AppError } from './utils/AppError.js';

export interface AppDependencies {
  prisma?: PrismaClient;
}

export function createApp(env: AppEnv, deps: AppDependencies = {}): Express {
  const app = express();
  const prisma = deps.prisma ?? getPrismaClient();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'"],
          imgSrc: ["'self'", 'data:'],
          fontSrc: ["'self'"],
          connectSrc: ["'self'"],
          objectSrc: ["'none'"],
          frameAncestors: ["'none'"],
        },
      },
    }),
  );

  const allowedOrigins = env.CLIENT_ORIGIN.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin(requestOrigin, callback) {
        if (!requestOrigin || allowedOrigins.includes(requestOrigin)) {
          callback(null, true);
          return;
        }
        callback(new AppError(403, 'FORBIDDEN_ORIGIN', 'Origin not allowed by CORS policy.'));
      },
      credentials: true,
    }),
  );

  app.use(cookieParser());
  app.use(express.json({ limit: '100kb' }));
  app.use('/api', createPublicRateLimiter());
  app.use('/api', healthRouter);
  app.use('/api', createAuthRouter(prisma, env));
  app.use('/api', createAdminHelplineRouter(prisma, env));
  app.use('/api', createAdminContentRouter(prisma, env));
  app.use('/api', createAdminAuditRouter(prisma, env));
  app.use('/api', createHelplineRouter(prisma));
  app.use('/api', createTipRouter(prisma));
  app.use('/api', createAwarenessRouter(prisma));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
