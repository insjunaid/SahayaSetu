import type { Request, Response } from 'express';
import { helplineFilterQuerySchema } from '@sahayasetu/shared';
import type { HelplineService } from '../services/helpline.service.js';
import { AppError } from '../utils/AppError.js';

const PUBLIC_CACHE_HEADER = 'public, max-age=300, stale-while-revalidate=86400';

export class HelplineController {
  constructor(private readonly service: HelplineService) {}

  list = async (req: Request, res: Response): Promise<void> => {
    const query = helplineFilterQuerySchema.parse(req.query);
    const result = await this.service.listActive(query);
    res.setHeader('Cache-Control', PUBLIC_CACHE_HEADER);
    res.status(200).json({
      data: result.items,
      meta: result.meta,
    });
  };

  exportSnapshot = async (_req: Request, res: Response): Promise<void> => {
    const snapshot = await this.service.exportActiveSnapshot();
    res.setHeader('Cache-Control', PUBLIC_CACHE_HEADER);
    res.status(200).json({
      data: snapshot,
    });
  };

  getBySlug = async (req: Request, res: Response): Promise<void> => {
    const slug = req.params['slug'];
    if (!slug) {
      throw new AppError(400, 'INVALID_SLUG', 'Helpline slug is required.');
    }
    const helpline = await this.service.getActiveBySlug(slug);
    if (!helpline) {
      throw new AppError(404, 'HELPLINE_NOT_FOUND', 'Helpline not found.');
    }
    res.setHeader('Cache-Control', PUBLIC_CACHE_HEADER);
    res.status(200).json({
      data: helpline,
    });
  };
}
