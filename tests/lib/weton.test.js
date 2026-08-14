import { describe, it, expect } from 'vitest';
import { getWeton, getPasaran, getNeptu } from '../../src/lib/weton.js';

describe('weton', () => {
  it('anchor 1 Jan 2024 = Senin Pahing, neptu 13', () => {
    const w = getWeton(new Date(2024, 0, 1));
    expect(w).toEqual({ hari: 'Senin', pasaran: 'Pahing', neptu: 13 });
  });

  it('pasaran cycles forward correctly (2 Jan 2024 = Pon)', () => {
    expect(getPasaran(new Date(2024, 0, 2))).toBe('Pon');
  });

  it('pasaran cycles backward correctly (31 Dec 2023 = Legi)', () => {
    expect(getPasaran(new Date(2023, 11, 31))).toBe('Legi');
  });

  it('Jumat Pon has neptu 13 (dokumen sumber: sisa 3 -> Donya)', () => {
    expect(getNeptu('Jumat', 'Pon')).toBe(13);
    expect(13 % 5).toBe(3);
  });
});
