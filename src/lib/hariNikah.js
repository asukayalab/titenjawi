import { hariNames, pasaranNames } from './data/constants.js';
import { getNeptu } from './weton.js';
import { pancasuda } from './rejeki.js';

// Loop 35 kombinasi hari-pasaran, jumlahkan dengan total neptu pasangan,
// sisa bagi 5 = 1/2/3 dianggap baik. Buang kombinasi berpasaran sama dengan
// pasaran lahir Pria ATAU Wanita — SRD FR-3
export function cariHariBaikPernikahan(wetonPria, wetonWanita) {
  const totalNeptuPasangan = wetonPria.neptu + wetonWanita.neptu;
  const hasil = [];

  for (const hari of hariNames) {
    for (const pasaran of pasaranNames) {
      if (pasaran === wetonPria.pasaran || pasaran === wetonWanita.pasaran) continue;

      const neptu = getNeptu(hari, pasaran);
      const total = neptu + totalNeptuPasangan;
      const { sisa, nama } = pancasuda(total);

      if (sisa === 1 || sisa === 2 || sisa === 3) {
        hasil.push({ hari, pasaran, neptu, total, sisa, nama });
      }
    }
  }

  return hasil;
}
