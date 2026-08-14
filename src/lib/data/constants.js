export const hariNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

export const pasaranNames = ['Legi', 'Pahing', 'Pon', 'Wage', 'Kliwon'];

export const neptuHari = {
  Minggu: 5,
  Senin: 4,
  Selasa: 3,
  Rabu: 7,
  Kamis: 8,
  Jumat: 6,
  Sabtu: 9,
};

export const neptuPasaran = {
  Legi: 5,
  Pahing: 9,
  Pon: 7,
  Wage: 4,
  Kliwon: 8,
};

export const bulanJawaNames = [
  'Sura', 'Sapar', 'Mulud', 'Bakda Mulud', 'Jumadilawal', 'Jumadilakir',
  'Rejeb', 'Ruwah', 'Pasa', 'Sawal', 'Dulkangidah', 'Besar',
];

export const bulanHijriahNames = [
  'Muharram', 'Safar', 'Rabiul Awal', 'Rabiul Akhir', 'Jumadil Awal', 'Jumadil Akhir',
  'Rajab', 'Syakban', 'Ramadan', 'Syawal', 'Zulkaidah', 'Zulhijah',
];

// Tahun Jawa = tahun Hijriah + 512 (offset epoch kalender Jawa vs Hijriah)
export const OFFSET_TAHUN_JAWA = 512;

// Arti sisa neptu dibagi 5 (Pancasuda), index = neptu % 5 (dari dokumen sumber Kodrat Rejeki)
export const pancasudaNames = ['Pati', 'Sri', 'Lungguh', 'Donya', 'Lara'];

// Arti sisa neptu dibagi 4, index = neptu % 4 (dari dokumen sumber Kodrat Rejeki)
export const sisaEmpatNames = ['Raga', 'Kerta', 'Sempoyong', 'Candi'];
