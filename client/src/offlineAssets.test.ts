import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const PUBLIC_DIR = path.resolve(__dirname, '../public');

describe('Offline website assets and safety copy', () => {
  it('provides required PNG/SVG website icons', () => {
    const required = [
      'favicon.svg',
      'offline.html',
      'icons/icon-192.png',
      'icons/icon-512.png',
      'icons/icon-maskable-512.png',
      'icons/apple-touch-icon.png',
    ];
    for (const rel of required) {
      expect(fs.existsSync(path.join(PUBLIC_DIR, rel)), `${rel} should exist`).toBe(true);
    }
  });

  it('keeps offline.html self-contained with 112, 14416, 1800-599-0019, and disclaimer', () => {
    const html = fs.readFileSync(path.join(PUBLIC_DIR, 'offline.html'), 'utf8');
    expect(html).toContain('Emergency: 112');
    expect(html).toContain('href="tel:112"');
    expect(html).toContain('href="tel:14416"');
    expect(html).toContain('href="tel:18005990019"');
    expect(html).toMatch(/not a replacement for\s+professional/i);
    // Zero external script/stylesheet/font network requests inside offline.html
    expect(html).not.toMatch(/https?:\/\//i);
  });
});
