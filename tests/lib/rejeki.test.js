import { describe, it, expect } from 'vitest';
import { pancasuda, sisaEmpat, lookupRejekiPersonal, getTabelRejeki } from '../../src/lib/rejeki.js';

describe('rejeki', () => {
  it('pancasuda sisa5: neptu 13 -> sisa 3 -> Donya', () => {
    expect(pancasuda(13)).toEqual({ sisa: 3, nama: 'Donya' });
  });

  it('sisaEmpat: neptu 13 -> sisa 1 -> Kerta', () => {
    expect(sisaEmpat(13)).toEqual({ sisa: 1, nama: 'Kerta' });
  });

  it('lookupRejekiPersonal: Minggu Kliwon usia 67 -> index 10, nilai 1 (dokumen sumber Kodrat Rejeki-2.xlsx)', () => {
    const hasil = lookupRejekiPersonal({ hari: 'Minggu', pasaran: 'Kliwon' }, 67);
    expect(hasil.neptu).toBe(13);
    expect(hasil.index).toBe(10);
    expect(hasil.nilai).toBe(1);
  });

  it('getTabelRejeki: rentang usia per baris cocok sama formula lookup', () => {
    const weton = { hari: 'Minggu', pasaran: 'Kliwon' };
    const tabel = getTabelRejeki(weton);

    expect(tabel[0]).toEqual({ index: 0, usiaAwal: 0, usiaAkhir: 11, nilai: 3 });
    expect(tabel[1]).toEqual({ index: 1, usiaAwal: 12, usiaAkhir: 17, nilai: 1 });

    // baris terakhir open-ended (dipakai buat clamp di lookupRejekiPersonal)
    const terakhir = tabel[tabel.length - 1];
    expect(terakhir.usiaAkhir).toBeNull();

    // konsistensi silang: tiap baris harus sama dengan hasil lookup di titik tengah rentangnya
    tabel.forEach((baris) => {
      const usiaCek = baris.usiaAkhir === null ? baris.usiaAwal + 3 : baris.usiaAwal;
      const hasil = lookupRejekiPersonal(weton, usiaCek);
      expect(hasil.nilai).toBe(baris.nilai);
    });
  });
});
