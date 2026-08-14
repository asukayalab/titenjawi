import rejekiDatabase from './data/rejeki-database.json' with { type: 'json' };
import { pancasudaNames, sisaEmpatNames } from './data/constants.js';

export function usiaPadaTahun(tanggalLahir, tahunCek) {
  return tahunCek - tanggalLahir.getFullYear();
}

export function pancasuda(neptu) {
  const sisa = neptu % 5;
  return { sisa, nama: pancasudaNames[sisa] };
}

// Sisa neptu dibagi 4 — dipakai fitur "Hari Baik Membangun Rumah" (roadmap), bukan Kodrat Rejeki
export function sisaEmpat(neptu) {
  const sisa = neptu % 4;
  return { sisa, nama: sisaEmpatNames[sisa] };
}

// index = max(0, floor(usia/6) - 1), clamp ke elemen terakhir kalau usia melebihi data (SRD FR-2)
export function lookupRejekiPersonal(weton, usia) {
  const key = `${weton.hari} ${weton.pasaran}`;
  const entry = rejekiDatabase[key];
  if (!entry) return null;

  const rawIndex = Math.max(0, Math.floor(usia / 6) - 1);
  const index = Math.min(rawIndex, entry.siklus.length - 1);

  return {
    neptu: entry.neptu,
    index,
    nilai: entry.siklus[index],
    pancasuda: pancasuda(entry.neptu),
  };
}

// Tabel penuh angka rejeki per rentang usia untuk satu weton — kebalikan dari
// lookupRejekiPersonal: tiap baris siklus dipetakan balik ke rentang usianya.
// Baris terakhir open-ended karena lookupRejekiPersonal nge-clamp ke situ.
export function getTabelRejeki(weton) {
  const key = `${weton.hari} ${weton.pasaran}`;
  const entry = rejekiDatabase[key];
  if (!entry) return null;

  return entry.siklus.map((nilai, index) => {
    const usiaAwal = index === 0 ? 0 : 6 * (index + 1);
    const usiaAkhir = index < entry.siklus.length - 1 ? 6 * (index + 2) - 1 : null;
    return { index, usiaAwal, usiaAkhir, nilai };
  });
}
