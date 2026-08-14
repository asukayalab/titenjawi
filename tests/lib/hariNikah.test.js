import { describe, it, expect } from 'vitest';
import { cariHariBaikPernikahan } from '../../src/lib/hariNikah.js';

describe('hariNikah', () => {
  const pria = { hari: 'Senin', pasaran: 'Pahing', neptu: 13 };
  const wanita = { hari: 'Selasa', pasaran: 'Pon', neptu: 10 };
  const hasil = cariHariBaikPernikahan(pria, wanita);

  it('tidak ada kombinasi berpasaran sama dengan pasaran pria/wanita', () => {
    hasil.forEach((h) => {
      expect(h.pasaran).not.toBe(pria.pasaran);
      expect(h.pasaran).not.toBe(wanita.pasaran);
    });
  });

  it('semua hasil sisa 5 nya 1, 2, atau 3', () => {
    hasil.forEach((h) => {
      expect([1, 2, 3]).toContain(h.sisa);
    });
  });

  it('total neptu = neptu kombinasi + neptu pria + neptu wanita', () => {
    hasil.forEach((h) => {
      expect(h.total).toBe(h.neptu + pria.neptu + wanita.neptu);
    });
  });
});
