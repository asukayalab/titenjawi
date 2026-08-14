import { getWeton } from './weton.js';

// Offset hari dari tanggal geblag (hitungan mundur-1 ala Jawa) — SRD FR-5
const OFFSETS = [
  { hari: 2, label: '3 Hari' },
  { hari: 6, label: '7 Hari' },
  { hari: 39, label: '40 Hari' },
  { hari: 99, label: '100 Hari' },
  { hari: 354, label: 'Pendhak 1' },
  { hari: 708, label: 'Pendhak 2' },
  { hari: 999, label: 'Nyewu (1000 Hari)' },
];

export function hitungPeringatanKematian(tanggalGeblag) {
  return OFFSETS.map(({ hari, label }) => {
    const tanggal = new Date(tanggalGeblag);
    tanggal.setDate(tanggal.getDate() + hari);
    return { label, tanggal, weton: getWeton(tanggal) };
  });
}
