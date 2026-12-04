import type { Request, Response } from 'express';
import type { AwarenessService } from '../services/awareness.service.js';
import { AppError } from '../utils/AppError.js';

const PUBLIC_CACHE_HEADER = 'public, max-age=300, stale-while-revalidate=86400';

export class AwarenessController {
  constructor(private readonly service: AwarenessService) {}

  listMyths = async (_req: Request, res: Response): Promise<void> => {
    const myths = await this.service.listPublishedMyths();
    res.setHeader('Cache-Control', PUBLIC_CACHE_HEADER);
    res.status(200).json({ data: myths });
  };

  listStories = async (_req: Request, res: Response): Promise<void> => {
    const stories = await this.service.listPublishedStories();
    res.setHeader('Cache-Control', PUBLIC_CACHE_HEADER);
    res.status(200).json({ data: stories });
  };

  getArticleBySlug = async (req: Request, res: Response): Promise<void> => {
    const slug = req.params['slug'];
    if (!slug) {
      throw new AppError(400, 'INVALID_SLUG', 'Article slug is required.');
    }
    const article = await this.service.getPublishedArticleBySlug(slug);
    if (!article) {
      throw new AppError(404, 'ARTICLE_NOT_FOUND', 'Article not found.');
    }
    res.setHeader('Cache-Control', PUBLIC_CACHE_HEADER);
    res.status(200).json({ data: article });
  };

  getDailyQuote = async (_req: Request, res: Response): Promise<void> => {
    const quote = await this.service.getDailyQuote();
    if (!quote) {
      throw new AppError(404, 'QUOTE_NOT_FOUND', 'No daily quote available.');
    }
    res.setHeader('Cache-Control', PUBLIC_CACHE_HEADER);
    res.status(200).json({ data: quote });
  };
}
