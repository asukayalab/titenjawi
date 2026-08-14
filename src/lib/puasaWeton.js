import { getWeton } from './weton.js';

// Cari tanggal terdekat (max 40 hari ke depan) yang wetonnya cocok, lalu 4 tanggal
// berikutnya berinterval 35 hari (siklus weton) — SRD FR-4
export function cariTanggalPuasaWeton(wetonTarget, mulaiDari = new Date(), maxHari = 40) {
  let tanggalPertama = null;

  for (let i = 0; i <= maxHari; i++) {
    const cek = new Date(mulaiDari);
    cek.setDate(cek.getDate() + i);
    const w = getWeton(cek);
    if (w.hari === wetonTarget.hari && w.pasaran === wetonTarget.pasaran) {
      tanggalPertama = cek;
      break;
    }
  }

  if (!tanggalPertama) return [];

  const hasil = [tanggalPertama];
  for (let i = 1; i < 5; i++) {
    const next = new Date(tanggalPertama);
    next.setDate(next.getDate() + 35 * i);
    hasil.push(next);
  }
  return hasil;
}
