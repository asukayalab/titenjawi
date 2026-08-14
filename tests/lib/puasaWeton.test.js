import { describe, it, expect } from 'vitest';
import { cariTanggalPuasaWeton } from '../../src/lib/puasaWeton.js';
import { getWeton } from '../../src/lib/weton.js';

describe('puasaWeton', () => {
  it('mengembalikan 5 tanggal, semua berweton sama, berinterval 35 hari', () => {
    const target = { hari: 'Senin', pasaran: 'Pahing' };
    const hasil = cariTanggalPuasaWeton(target, new Date(2024, 0, 1));

    expect(hasil).toHaveLength(5);
    expect(hasil[0]).toEqual(new Date(2024, 0, 1));

    hasil.forEach((tanggal) => {
      const w = getWeton(tanggal);
      expect(w.hari).toBe(target.hari);
      expect(w.pasaran).toBe(target.pasaran);
    });

    const gapHari = (hasil[1] - hasil[0]) / (24 * 60 * 60 * 1000);
    expect(gapHari).toBe(35);
  });
});
