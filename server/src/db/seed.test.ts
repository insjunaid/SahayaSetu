import type { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { describe, expect, it, vi } from 'vitest';
import { BCRYPT_COST, seedDatabase } from './seed.js';
import { SEED_MYTHS, SEED_QUOTES, SEED_STORIES, SEED_TIPS } from './seedData/awareness.js';
import { SEED_HELPLINES } from './seedData/helplines.js';

describe('CONTENT_GUIDE seed data & runner', () => {
  it('seeds only the official CONTENT_GUIDE helplines with NEEDS_REVIEW on verify items', () => {
    expect(SEED_HELPLINES.map((h) => h.slug)).toEqual([
      'emergency-112',
      'tele-manas',
      'kiran',
      'childline-1098',
      'women-181',
    ]);

    const statusBySlug = new Map(SEED_HELPLINES.map((h) => [h.slug, h.status]));
    expect(statusBySlug.get('emergency-112')).toBe('ACTIVE');
    expect(statusBySlug.get('tele-manas')).toBe('NEEDS_REVIEW');
    expect(statusBySlug.get('kiran')).toBe('NEEDS_REVIEW');
    expect(statusBySlug.get('childline-1098')).toBe('NEEDS_REVIEW');
    expect(statusBySlug.get('women-181')).toBe('NEEDS_REVIEW');

    for (const helpline of SEED_HELPLINES) {
      expect(helpline.sourceUrl).toMatch(/^https:\/\//);
      expect(helpline.lastVerifiedAt).toBeInstanceOf(Date);
    }
  });

  it('meets CONTENT_GUIDE limits for quotes, tips, myths, and composite stories', () => {
    expect(SEED_QUOTES.length).toBeGreaterThanOrEqual(30);
    for (const quote of SEED_QUOTES) {
      expect(quote.text.en.length).toBeLessThanOrEqual(140);
    }

    expect(SEED_TIPS).toHaveLength(4);
    for (const tip of SEED_TIPS) {
      const wordCount = tip.bodyMd.en.trim().split(/\s+/).length;
      expect(wordCount).toBeLessThanOrEqual(120);
      expect(tip.whenToSeekHelp.en.length).toBeGreaterThan(0);
    }

    expect(SEED_MYTHS.length).toBeGreaterThanOrEqual(8);
    expect(SEED_STORIES.length).toBeGreaterThanOrEqual(3);
    for (const story of SEED_STORIES) {
      expect(story.title.en.toLowerCase()).toContain('composite story');
    }
  });

  it('upserts helplines and creates awareness entries idempotently', async () => {
    const helplineUpsert = vi.fn().mockResolvedValue({});
    const articleUpsert = vi.fn().mockResolvedValue({});
    const countZero = vi.fn().mockResolvedValue(0);
    const createMany = vi.fn().mockResolvedValue({ count: 1 });

    const mockPrisma = {
      helpline: { upsert: helplineUpsert },
      article: { upsert: articleUpsert },
      mythFact: { count: countZero, createMany },
      tip: { count: countZero, createMany },
      story: { count: countZero, createMany },
      quote: { count: countZero, createMany },
    } as unknown as PrismaClient;

    await seedDatabase(mockPrisma);

    expect(helplineUpsert).toHaveBeenCalledTimes(SEED_HELPLINES.length);
    expect(articleUpsert).toHaveBeenCalledTimes(1);
    expect(createMany).toHaveBeenCalledTimes(4);
  });

  it('seeds first ADMIN user from env credentials with bcrypt cost 12 hash', async () => {
    const helplineUpsert = vi.fn().mockResolvedValue({});
    const articleUpsert = vi.fn().mockResolvedValue({});
    const countOne = vi.fn().mockResolvedValue(1);
    const adminUpsert = vi.fn().mockResolvedValue({});

    const mockPrisma = {
      helpline: { upsert: helplineUpsert },
      article: { upsert: articleUpsert },
      mythFact: { count: countOne },
      tip: { count: countOne },
      story: { count: countOne },
      quote: { count: countOne },
      adminUser: { upsert: adminUpsert },
    } as unknown as PrismaClient;

    await seedDatabase(mockPrisma, {
      adminEmail: 'Admin@Example.org',
      adminPassword: 'strong-pass-123!',
    });

    expect(adminUpsert).toHaveBeenCalledTimes(1);
    const call = adminUpsert.mock.calls[0]?.[0] as {
      where: { email: string };
      create: { email: string; passwordHash: string; role: string };
    };
    expect(call.where.email).toBe('admin@example.org');
    expect(call.create.role).toBe('ADMIN');
    expect(call.create.passwordHash).not.toContain('strong-pass-123!');
    expect(bcrypt.getRounds(call.create.passwordHash)).toBe(BCRYPT_COST);
    expect(await bcrypt.compare('strong-pass-123!', call.create.passwordHash)).toBe(true);
  });
});
