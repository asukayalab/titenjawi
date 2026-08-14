import { describe, it, expect } from 'vitest';
import { getLiburNasional, getLiburInternasional, liburNasional } from '../../src/lib/data/hariLibur.js';

describe('hariLibur', () => {
  it('getLiburNasional: 17 Agustus 2026 -> Hari Kemerdekaan RI', () => {
    expect(getLiburNasional(2026, 8, 17)?.nama).toBe('Hari Kemerdekaan RI');
  });

  it('getLiburNasional: tanggal biasa -> null', () => {
    expect(getLiburNasional(2026, 8, 18)).toBeNull();
  });

  it('getLiburNasional: tahun belum tersedia -> null (bukan nebak tanggal)', () => {
    expect(getLiburNasional(2027, 1, 1)).toBeNull();
  });

  it('setiap tahun di dataset punya 17 hari libur nasional (sesuai SKB)', () => {
    Object.values(liburNasional).forEach((list) => {
      expect(list).toHaveLength(17);
    });
  });

  it('getLiburInternasional: 14 Februari -> Hari Valentine', () => {
    expect(getLiburInternasional(2, 14)?.nama).toBe('Hari Valentine');
  });
});
