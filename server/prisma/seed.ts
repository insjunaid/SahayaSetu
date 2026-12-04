import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { seedDatabase } from '../src/db/seed.js';
import { logger } from '../src/utils/logger.js';

const prisma = new PrismaClient();

seedDatabase(prisma, {
  adminEmail: process.env.ADMIN_SEED_EMAIL,
  adminPassword: process.env.ADMIN_SEED_PASSWORD,
})
  .then(() => {
    logger.info('Database seeded successfully from CONTENT_GUIDE');
  })
  .catch((err: unknown) => {
    logger.error(
      { errName: err instanceof Error ? err.name : 'SeedError' },
      'Failed to seed database',
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
