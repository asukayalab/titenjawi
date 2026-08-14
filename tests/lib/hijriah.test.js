import { describe, it, expect } from 'vitest';
import { getHijriahTanggal } from '../../src/lib/hijriah.js';

describe('hijriah', () => {
  it('mengembalikan day/month/year/namaBulan yang valid', () => {
    const h = getHijriahTanggal(new Date(2024, 0, 1));
    expect(h.day).toBeGreaterThanOrEqual(1);
    expect(h.day).toBeLessThanOrEqual(30);
    expect(h.month).toBeGreaterThanOrEqual(1);
    expect(h.month).toBeLessThanOrEqual(12);
    expect(h.namaBulan).toBeTruthy();
  });
});
