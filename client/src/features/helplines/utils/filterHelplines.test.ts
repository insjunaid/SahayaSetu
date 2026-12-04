import type { HelplineDto } from '@sahayasetu/shared';
import { describe, expect, it } from 'vitest';
import { DEFAULT_FILTERS, filterHelplines, hasActiveFilters } from './filterHelplines';

const SAMPLE: HelplineDto[] = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    slug: 'tele-manas',
    name: { en: 'Tele-MANAS', hi: 'टेली-मानस' },
    description: { en: 'National mental health support' },
    phonePrimary: '14416',
    phoneAlt: [],
    category: 'GENERAL',
    is24x7: true,
    languages: ['en', 'hi', 'kn'],
    states: ['ALL'],
    operatedBy: 'MoHFW',
    sourceUrl: 'https://telemanas.mohfw.gov.in/',
    lastVerifiedAt: '2026-12-03',
    verifiedBy: 'admin',
    status: 'ACTIVE',
    priority: 1,
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    slug: 'karnataka-student-cell',
    name: { en: 'Campus Care Karnataka' },
    description: { en: 'Daytime student counselling' },
    phonePrimary: '080-0000-0000',
    phoneAlt: [],
    category: 'STUDENT',
    is24x7: false,
    languages: ['en', 'kn'],
    states: ['Karnataka'],
    operatedBy: 'State Cell',
    sourceUrl: 'https://example.edu.in/',
    lastVerifiedAt: '2026-12-03',
    verifiedBy: 'admin',
    status: 'ACTIVE',
    priority: 2,
  },
];

describe('filterHelplines', () => {
  it('returns all helplines with default filters', () => {
    expect(filterHelplines(SAMPLE, DEFAULT_FILTERS)).toHaveLength(2);
    expect(hasActiveFilters(DEFAULT_FILTERS)).toBe(false);
  });

  it('includes ALL-India helplines when filtering by a specific state', () => {
    const result = filterHelplines(SAMPLE, { ...DEFAULT_FILTERS, state: 'Maharashtra' });
    expect(result.map((h) => h.slug)).toEqual(['tele-manas']);
  });

  it('filters by language, 24/7, category, and search query', () => {
    expect(filterHelplines(SAMPLE, { ...DEFAULT_FILTERS, lang: 'hi' })).toHaveLength(1);
    expect(filterHelplines(SAMPLE, { ...DEFAULT_FILTERS, is247: true })).toHaveLength(1);
    expect(filterHelplines(SAMPLE, { ...DEFAULT_FILTERS, category: 'STUDENT' })).toHaveLength(1);
    expect(filterHelplines(SAMPLE, { ...DEFAULT_FILTERS, q: '14416' })).toHaveLength(1);
    expect(filterHelplines(SAMPLE, { ...DEFAULT_FILTERS, q: 'टेली' })).toHaveLength(1);
  });
});
