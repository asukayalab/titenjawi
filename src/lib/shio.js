const SHIO_NAMES = [
  'Tikus', 'Kerbau', 'Macan', 'Kelinci', 'Naga', 'Ular',
  'Kuda', 'Kambing', 'Monyet', 'Ayam', 'Anjing', 'Babi',
];

// 2020 = tahun Tikus, dipakai sebagai referensi siklus 12 tahun
const SHIO_REFERENCE_YEAR = 2020;

// Elemen mengikuti digit akhir tahun (siklus batang langit Tionghoa)
const ELEMEN_BY_LAST_DIGIT = {
  0: 'Logam', 1: 'Logam',
  2: 'Air', 3: 'Air',
  4: 'Kayu', 5: 'Kayu',
  6: 'Api', 7: 'Api',
  8: 'Tanah', 9: 'Tanah',
};

export function getShioElemen(year) {
  const shioIndex = (((year - SHIO_REFERENCE_YEAR) % 12) + 12) % 12;
  const shio = SHIO_NAMES[shioIndex];
  const elemen = ELEMEN_BY_LAST_DIGIT[Math.abs(year) % 10];
  return { shio, elemen };
}
