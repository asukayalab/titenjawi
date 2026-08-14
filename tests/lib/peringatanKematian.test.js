import { describe, it, expect } from 'vitest';
import { hitungPeringatanKematian } from '../../src/lib/peringatanKematian.js';

describe('peringatanKematian', () => {
  it('menghasilkan 7 peringatan dengan offset & label yang benar', () => {
    const geblag = new Date(2024, 0, 1);
    const hasil = hitungPeringatanKematian(geblag);

    expect(hasil).toHaveLength(7);
    expect(hasil.map((h) => h.label)).toEqual([
      '3 Hari', '7 Hari', '40 Hari', '100 Hari', 'Pendhak 1', 'Pendhak 2', 'Nyewu (1000 Hari)',
    ]);

    const MS_PER_DAY = 24 * 60 * 60 * 1000;
    expect(hasil[0].tanggal).toEqual(new Date(2024, 0, 3)); // geblag + 2
    expect(Math.round((hasil[6].tanggal - geblag) / MS_PER_DAY)).toBe(999); // Nyewu = geblag + 999
  });
});
