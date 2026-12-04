import { describe, expect, it } from 'vitest';
import { APP_NAME, EMERGENCY_NUMBER, TELE_MANAS_NUMBER, apiErrorSchema } from './index.js';

describe('@sahayasetu/shared', () => {
  it('exposes core safety constants', () => {
    expect(APP_NAME).toBe('SahayaSetu');
    expect(EMERGENCY_NUMBER).toBe('112');
    expect(TELE_MANAS_NUMBER).toBe('14416');
  });

  it('validates standard API error shape', () => {
    const parsed = apiErrorSchema.parse({
      error: { code: 'NOT_FOUND', message: 'Resource not found' },
    });
    expect(parsed.error.code).toBe('NOT_FOUND');
  });
});
