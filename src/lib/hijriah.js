import { bulanJawaNames, bulanHijriahNames, OFFSET_TAHUN_JAWA } from './data/constants.js';

// Konversi Masehi -> Hijriah, algoritma tabular deterministik (civil) via Julian day.
// Dipakai daripada Intl.DateTimeFormat karena hasil kalender 'islamic' Intl berbeda-beda
// antar browser/ICU data — algoritma ini konsisten di semua tempat.
function gregorianToHijri(gy, gm, gd) {
  const jd = Math.floor((1461 * (gy + 4800 + Math.floor((gm - 14) / 12))) / 4)
    + Math.floor((367 * (gm - 2 - 12 * Math.floor((gm - 14) / 12))) / 12)
    - Math.floor((3 * Math.floor((gy + 4900 + Math.floor((gm - 14) / 12)) / 100)) / 4)
    + gd - 32075;
  let l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
  const hm = Math.floor((24 * l) / 709);
  const hd = l - Math.floor((709 * hm) / 24);
  const hy = 30 * n + j - 30;
  return { hy, hm, hd };
}

export function getHijriahTanggal(date) {
  const { hy, hm, hd } = gregorianToHijri(date.getFullYear(), date.getMonth() + 1, date.getDate());
  return {
    day: hd,
    month: hm,
    year: hy,
    namaBulan: bulanJawaNames[hm - 1],
    namaBulanHijriah: bulanHijriahNames[hm - 1],
    tahunJawa: hy + OFFSET_TAHUN_JAWA,
  };
}
