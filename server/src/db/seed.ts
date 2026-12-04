import type { Prisma, PrismaClient } from '@prisma/client';
import type { LocalizedText } from '@sahayasetu/shared';
import bcrypt from 'bcryptjs';
import {
  SEED_MYTHS,
  SEED_QUOTES,
  SEED_STORIES,
  SEED_SUPPORT_ARTICLE,
  SEED_TIPS,
} from './seedData/awareness.js';
import { SEED_HELPLINES } from './seedData/helplines.js';

export const BCRYPT_COST = 12;

export interface SeedDatabaseOptions {
  adminEmail?: string;
  adminPassword?: string;
}

function toJsonValue(text: LocalizedText): Prisma.InputJsonObject {
  return {
    en: text.en,
    ...(text.hi !== undefined ? { hi: text.hi } : {}),
    ...(text.kn !== undefined ? { kn: text.kn } : {}),
  };
}

export async function seedDatabase(
  prisma: PrismaClient,
  options: SeedDatabaseOptions = {},
): Promise<void> {
  for (const helpline of SEED_HELPLINES) {
    await prisma.helpline.upsert({
      where: { slug: helpline.slug },
      update: {
        name: toJsonValue(helpline.name),
        description: toJsonValue(helpline.description),
        phonePrimary: helpline.phonePrimary,
        phoneAlt: helpline.phoneAlt,
        website: helpline.website,
        category: helpline.category,
        is24x7: helpline.is24x7,
        hoursText: helpline.hoursText,
        languages: helpline.languages,
        states: helpline.states,
        operatedBy: helpline.operatedBy,
        sourceUrl: helpline.sourceUrl,
        lastVerifiedAt: helpline.lastVerifiedAt,
        verifiedBy: helpline.verifiedBy,
        status: helpline.status,
        priority: helpline.priority,
      },
      create: {
        slug: helpline.slug,
        name: toJsonValue(helpline.name),
        description: toJsonValue(helpline.description),
        phonePrimary: helpline.phonePrimary,
        phoneAlt: helpline.phoneAlt,
        website: helpline.website,
        category: helpline.category,
        is24x7: helpline.is24x7,
        hoursText: helpline.hoursText,
        languages: helpline.languages,
        states: helpline.states,
        operatedBy: helpline.operatedBy,
        sourceUrl: helpline.sourceUrl,
        lastVerifiedAt: helpline.lastVerifiedAt,
        verifiedBy: helpline.verifiedBy,
        status: helpline.status,
        priority: helpline.priority,
      },
    });
  }

  await prisma.article.upsert({
    where: { slug: SEED_SUPPORT_ARTICLE.slug },
    update: {
      title: toJsonValue(SEED_SUPPORT_ARTICLE.title),
      bodyMd: toJsonValue(SEED_SUPPORT_ARTICLE.bodyMd),
      type: SEED_SUPPORT_ARTICLE.type,
      status: 'PUBLISHED',
    },
    create: {
      slug: SEED_SUPPORT_ARTICLE.slug,
      title: toJsonValue(SEED_SUPPORT_ARTICLE.title),
      bodyMd: toJsonValue(SEED_SUPPORT_ARTICLE.bodyMd),
      type: SEED_SUPPORT_ARTICLE.type,
      status: 'PUBLISHED',
    },
  });

  if ((await prisma.mythFact.count()) === 0) {
    await prisma.mythFact.createMany({
      data: SEED_MYTHS.map((item) => ({
        order: item.order,
        myth: toJsonValue(item.myth),
        fact: toJsonValue(item.fact),
        sourceUrl: item.sourceUrl,
        status: 'PUBLISHED',
      })),
    });
  }

  if ((await prisma.tip.count()) === 0) {
    await prisma.tip.createMany({
      data: SEED_TIPS.map((item) => ({
        order: item.order,
        category: item.category,
        title: toJsonValue(item.title),
        bodyMd: toJsonValue(item.bodyMd),
        whenToSeekHelp: toJsonValue(item.whenToSeekHelp),
        status: 'PUBLISHED',
      })),
    });
  }

  if ((await prisma.story.count()) === 0) {
    const publishedAt = new Date('2026-12-03T00:00:00.000Z');
    await prisma.story.createMany({
      data: SEED_STORIES.map((item) => ({
        title: toJsonValue(item.title),
        bodyMd: toJsonValue(item.bodyMd),
        contentWarning: item.contentWarning,
        reviewedBy: item.reviewedBy,
        status: 'PUBLISHED',
        publishedAt,
      })),
    });
  }

  if ((await prisma.quote.count()) === 0) {
    await prisma.quote.createMany({
      data: SEED_QUOTES.map((item) => ({
        text: toJsonValue(item.text),
        status: 'PUBLISHED',
      })),
    });
  }

  const adminEmail = options.adminEmail?.trim().toLowerCase();
  const adminPassword = options.adminPassword;
  if (adminEmail && adminPassword && adminPassword.length >= 8) {
    const passwordHash = await bcrypt.hash(adminPassword, BCRYPT_COST);
    await prisma.adminUser.upsert({
      where: { email: adminEmail },
      update: { role: 'ADMIN' },
      create: {
        email: adminEmail,
        passwordHash,
        role: 'ADMIN',
      },
    });
  }
}
