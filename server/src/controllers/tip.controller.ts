import { tipQuerySchema } from '@sahayasetu/shared';
import type { Request, Response } from 'express';
import type { TipService } from '../services/tip.service.js';

const PUBLIC_CACHE_HEADER = 'public, max-age=300, stale-while-revalidate=86400';

export class TipController {
  constructor(private readonly service: TipService) {}

  list = async (req: Request, res: Response): Promise<void> => {
    const query = tipQuerySchema.parse(req.query);
    const tips = await this.service.listPublished(query.category);
    res.setHeader('Cache-Control', PUBLIC_CACHE_HEADER);
    res.status(200).json({ data: tips });
  };
}
