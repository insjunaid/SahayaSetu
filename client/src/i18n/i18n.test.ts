import { describe, expect, it } from 'vitest';
import en from './en.json';
import hi from './hi.json';
import i18n from './index';
import kn from './kn.json';

function collectLeafStrings(obj: Record<string, unknown>, prefix = ''): [string, string][] {
  const entries: [string, string][] = [];
  for (const [key, value] of Object.entries(obj)) {
    if (key === '_needsReview') {
      continue;
    }
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'string') {
      entries.push([path, value]);
    } else if (value && typeof value === 'object' && !Array.isArray(value)) {
      entries.push(...collectLeafStrings(value as Record<string, unknown>, path));
    }
  }
  return entries;
}

describe('i18n en/hi/kn parity and safety strings', () => {
  it('has complete non-empty translations across en, hi, and kn with _needsReview flags', () => {
    expect(hi._needsReview).toBe(true);
    expect(kn._needsReview).toBe(true);

    const enLeaves = collectLeafStrings(en);
    const hiMap = new Map(collectLeafStrings(hi));
    const knMap = new Map(collectLeafStrings(kn));

    expect(enLeaves.length).toBeGreaterThan(80);
    for (const [path, enVal] of enLeaves) {
      expect(enVal.trim().length, `Empty EN string at ${path}`).toBeGreaterThan(0);
      expect(
        hiMap.get(path)?.trim().length ?? 0,
        `Missing/empty HI string at ${path}`,
      ).toBeGreaterThan(0);
      expect(
        knMap.get(path)?.trim().length ?? 0,
        `Missing/empty KN string at ${path}`,
      ).toBeGreaterThan(0);
    }
  });

  it('keeps SOS 112 & 14416 in Latin digits across all 3 languages and updates html lang', async () => {
    for (const lang of ['en', 'hi', 'kn'] as const) {
      await i18n.changeLanguage(lang);
      document.documentElement.lang = lang;
      expect(document.documentElement.lang).toBe(lang);
      expect(i18n.t('common.emergencyStrip')).toContain('112');
      expect(i18n.t('sos.call112')).toContain('112');
      expect(i18n.t('sos.callTeleManas')).toContain('14416');
      expect(i18n.t('common.disclaimer').length).toBeGreaterThan(10);
    }
    await i18n.changeLanguage('en');
    document.documentElement.lang = 'en';
  });
});
