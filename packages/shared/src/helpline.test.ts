import { describe, expect, it } from 'vitest';
import { isHelplineStale, pickLocalizedText } from './helpline.js';

describe('helpline shared helpers', () => {
  it('flags helplines older than 180 days as stale', () => {
    const now = new Date('2026-12-03T00:00:00.000Z');
    expect(isHelplineStale('2026-11-01', now)).toBe(false);
    expect(isHelplineStale('2026-06-06', now)).toBe(false);
    expect(isHelplineStale('2026-06-01', now)).toBe(true);
    expect(isHelplineStale('invalid-date', now)).toBe(true);
  });

  it('picks selected language (including regional tags) and falls back to English', () => {
    const text = { en: 'Tele-MANAS', hi: 'टेली-मानस', kn: '   ' };
    expect(pickLocalizedText(text, 'hi')).toBe('टेली-मानस');
    expect(pickLocalizedText(text, 'hi-IN')).toBe('टेली-मानस');
    expect(pickLocalizedText(text, 'kn')).toBe('Tele-MANAS');
    expect(pickLocalizedText(text, 'kn-IN')).toBe('Tele-MANAS');
    expect(pickLocalizedText(text, 'en')).toBe('Tele-MANAS');
  });
});
