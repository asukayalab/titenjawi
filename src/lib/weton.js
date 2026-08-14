import { hariNames, pasaranNames, neptuHari, neptuPasaran } from './data/constants.js';

// Anchor: 1 Jan 2024 = Senin Pahing (satu-satunya sumber, lihat docs/04-ARCHITECTURE.md §3)
const ANCHOR_UTC = Date.UTC(2024, 0, 1);
const ANCHOR_PASARAN_INDEX = pasaranNames.indexOf('Pahing');

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function toUtcMidnight(date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
}

export function getPasaran(date) {
  const daysSinceAnchor = Math.floor((toUtcMidnight(date) - ANCHOR_UTC) / MS_PER_DAY);
  const index = (((daysSinceAnchor + ANCHOR_PASARAN_INDEX) % 5) + 5) % 5;
  return pasaranNames[index];
}

export function getNeptu(hari, pasaran) {
  return neptuHari[hari] + neptuPasaran[pasaran];
}

export function getWeton(date) {
  const hari = hariNames[date.getDay()];
  const pasaran = getPasaran(date);
  return { hari, pasaran, neptu: getNeptu(hari, pasaran) };
}
