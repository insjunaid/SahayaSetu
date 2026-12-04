import {
  adminArticleInputSchema,
  adminArticleUpdateSchema,
  adminMythInputSchema,
  adminMythUpdateSchema,
  adminQuoteInputSchema,
  adminQuoteUpdateSchema,
  adminStoryInputSchema,
  adminStoryUpdateSchema,
  adminTipInputSchema,
  adminTipUpdateSchema,
} from '@sahayasetu/shared';
import type { Request, RequestHandler, Response } from 'express';
import { z, type ZodType } from 'zod';
import type { AuthenticatedAdmin, RequestWithAdmin } from '../middleware/auth.js';
import type { AdminContentService } from '../services/adminContent.service.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const uuidParamSchema = z.string().uuid('Invalid record ID.');

function readAdminOrThrow(req: Request): AuthenticatedAdmin {
  const adminUser = (req as RequestWithAdmin).adminUser;
  if (!adminUser) {
    throw new AppError(401, 'UNAUTHORIZED', 'Authentication required.');
  }
  return adminUser;
}

function readIdOrThrow(req: Request): string {
  const parsed = uuidParamSchema.safeParse(req.params.id);
  if (!parsed.success) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Invalid record ID.');
  }
  return parsed.data;
}

interface CrudHandlers<TItem, TCreate, TUpdate> {
  list: () => Promise<TItem[]>;
  create: (input: TCreate, admin: AuthenticatedAdmin) => Promise<TItem>;
  update: (id: string, input: TUpdate, admin: AuthenticatedAdmin) => Promise<TItem>;
  archive: (id: string, admin: AuthenticatedAdmin) => Promise<TItem>;
  createSchema: ZodType<TCreate, z.ZodTypeDef, unknown>;
  updateSchema: ZodType<TUpdate, z.ZodTypeDef, unknown>;
}

function buildCrudController<TItem, TCreate, TUpdate>(
  handlers: CrudHandlers<TItem, TCreate, TUpdate>,
): {
  list: RequestHandler;
  create: RequestHandler;
  update: RequestHandler;
  archive: RequestHandler;
} {
  return {
    list: asyncHandler(async (_req: Request, res: Response) => {
      const data = await handlers.list();
      res.setHeader('Cache-Control', 'no-store');
      res.status(200).json({ data });
    }),
    create: asyncHandler(async (req: Request, res: Response) => {
      const admin = readAdminOrThrow(req);
      const parsed = handlers.createSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new AppError(
          400,
          'VALIDATION_ERROR',
          'Invalid content payload.',
          parsed.error.flatten(),
        );
      }
      const data = await handlers.create(parsed.data, admin);
      res.setHeader('Cache-Control', 'no-store');
      res.status(201).json({ data });
    }),
    update: asyncHandler(async (req: Request, res: Response) => {
      const admin = readAdminOrThrow(req);
      const id = readIdOrThrow(req);
      const parsed = handlers.updateSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new AppError(
          400,
          'VALIDATION_ERROR',
          'Invalid content update payload.',
          parsed.error.flatten(),
        );
      }
      const data = await handlers.update(id, parsed.data, admin);
      res.setHeader('Cache-Control', 'no-store');
      res.status(200).json({ data });
    }),
    archive: asyncHandler(async (req: Request, res: Response) => {
      const admin = readAdminOrThrow(req);
      const id = readIdOrThrow(req);
      const data = await handlers.archive(id, admin);
      res.setHeader('Cache-Control', 'no-store');
      res.status(200).json({ data });
    }),
  };
}

export class AdminContentController {
  readonly myths;
  readonly tips;
  readonly stories;
  readonly articles;
  readonly quotes;

  constructor(service: AdminContentService) {
    this.myths = buildCrudController({
      list: () => service.listMyths(),
      create: (input, admin) => service.createMyth(input, admin),
      update: (id, input, admin) => service.updateMyth(id, input, admin),
      archive: (id, admin) => service.archiveMyth(id, admin),
      createSchema: adminMythInputSchema,
      updateSchema: adminMythUpdateSchema,
    });

    this.tips = buildCrudController({
      list: () => service.listTips(),
      create: (input, admin) => service.createTip(input, admin),
      update: (id, input, admin) => service.updateTip(id, input, admin),
      archive: (id, admin) => service.archiveTip(id, admin),
      createSchema: adminTipInputSchema,
      updateSchema: adminTipUpdateSchema,
    });

    this.stories = buildCrudController({
      list: () => service.listStories(),
      create: (input, admin) => service.createStory(input, admin),
      update: (id, input, admin) => service.updateStory(id, input, admin),
      archive: (id, admin) => service.archiveStory(id, admin),
      createSchema: adminStoryInputSchema,
      updateSchema: adminStoryUpdateSchema,
    });

    this.articles = buildCrudController({
      list: () => service.listArticles(),
      create: (input, admin) => service.createArticle(input, admin),
      update: (id, input, admin) => service.updateArticle(id, input, admin),
      archive: (id, admin) => service.archiveArticle(id, admin),
      createSchema: adminArticleInputSchema,
      updateSchema: adminArticleUpdateSchema,
    });

    this.quotes = buildCrudController({
      list: () => service.listQuotes(),
      create: (input, admin) => service.createQuote(input, admin),
      update: (id, input, admin) => service.updateQuote(id, input, admin),
      archive: (id, admin) => service.archiveQuote(id, admin),
      createSchema: adminQuoteInputSchema,
      updateSchema: adminQuoteUpdateSchema,
    });
  }
}
