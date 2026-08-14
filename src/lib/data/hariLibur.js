// Hari libur nasional Indonesia — SUMBER RESMI: SKB 3 Menteri (Menteri Agama,
// Menteri Ketenagakerjaan, Menaker PANRB), dicek silang lewat:
// - 2026: setneg.go.id (https://setneg.go.id/baca/index/inilah_skb_3_menteri_libur_nasional_dan_cuti_bersama_2026)
//         & kemenag.go.id (https://kemenag.go.id/en/nasional/pemerintah-tetapkan-17-hari-libur-nasional-dan-8-cuti-bersama-2026-cAwAy)
// - 2025: kemenag.go.id (https://kemenag.go.id/en/nasional/pemerintah-tetapkan-libur-nasional-dan-cuti-bersama-2025-total-27-hari-0cP5a)
// Cuti bersama TIDAK dimasukkan (bukan "hari libur nasional" resmi, cuma cuti tambahan).
// Tahun 2027+ belum tersedia karena SKB baru diterbitkan ~3-4 bulan sebelum
// tahun berjalan (terutama hari raya berbasis kalender Hijriah/Saka yang
// tanggalnya beda tiap tahun) — jangan ditambah tanggal "perkiraan".
export const liburNasional = {
  2025: [
    { bulan: 1, tanggal: 1, nama: 'Tahun Baru Masehi' },
    { bulan: 1, tanggal: 27, nama: 'Isra Mikraj Nabi Muhammad SAW' },
    { bulan: 1, tanggal: 29, nama: 'Tahun Baru Imlek 2576 Kongzili' },
    { bulan: 3, tanggal: 29, nama: 'Hari Suci Nyepi (Tahun Baru Saka 1947)' },
    { bulan: 3, tanggal: 31, nama: 'Hari Raya Idulfitri 1446 H' },
    { bulan: 4, tanggal: 1, nama: 'Hari Raya Idulfitri 1446 H' },
    { bulan: 4, tanggal: 18, nama: 'Wafat Yesus Kristus' },
    { bulan: 4, tanggal: 20, nama: 'Kebangkitan Yesus Kristus (Paskah)' },
    { bulan: 5, tanggal: 1, nama: 'Hari Buruh Internasional' },
    { bulan: 5, tanggal: 12, nama: 'Hari Raya Waisak 2569 BE' },
    { bulan: 5, tanggal: 29, nama: 'Kenaikan Yesus Kristus' },
    { bulan: 6, tanggal: 1, nama: 'Hari Lahir Pancasila' },
    { bulan: 6, tanggal: 6, nama: 'Hari Raya Iduladha 1446 H' },
    { bulan: 6, tanggal: 27, nama: '1 Muharam Tahun Baru Islam 1447 H' },
    { bulan: 8, tanggal: 17, nama: 'Hari Kemerdekaan RI' },
    { bulan: 9, tanggal: 5, nama: 'Maulid Nabi Muhammad SAW' },
    { bulan: 12, tanggal: 25, nama: 'Hari Raya Natal' },
  ],
  2026: [
    { bulan: 1, tanggal: 1, nama: 'Tahun Baru Masehi' },
    { bulan: 1, tanggal: 16, nama: 'Isra Mikraj Nabi Muhammad SAW' },
    { bulan: 2, tanggal: 17, nama: 'Tahun Baru Imlek 2577 Kongzili' },
    { bulan: 3, tanggal: 19, nama: 'Hari Suci Nyepi (Tahun Baru Saka 1948)' },
    { bulan: 3, tanggal: 21, nama: 'Hari Raya Idulfitri 1447 H' },
    { bulan: 3, tanggal: 22, nama: 'Hari Raya Idulfitri 1447 H' },
    { bulan: 4, tanggal: 3, nama: 'Wafat Yesus Kristus' },
    { bulan: 4, tanggal: 5, nama: 'Kebangkitan Yesus Kristus (Paskah)' },
    { bulan: 5, tanggal: 1, nama: 'Hari Buruh Internasional' },
    { bulan: 5, tanggal: 14, nama: 'Kenaikan Yesus Kristus' },
    { bulan: 5, tanggal: 27, nama: 'Hari Raya Iduladha 1447 H' },
    { bulan: 5, tanggal: 31, nama: 'Hari Raya Waisak 2570 BE' },
    { bulan: 6, tanggal: 1, nama: 'Hari Lahir Pancasila' },
    { bulan: 6, tanggal: 16, nama: '1 Muharam Tahun Baru Islam 1448 H' },
    { bulan: 8, tanggal: 17, nama: 'Hari Kemerdekaan RI' },
    { bulan: 8, tanggal: 25, nama: 'Maulid Nabi Muhammad SAW' },
    { bulan: 12, tanggal: 25, nama: 'Hari Raya Natal' },
  ],
};

// Hari internasional — cuma set kecil yang tanggalnya tetap tiap tahun (Gregorian).
// Women's Day & Earth Day: hari peringatan resmi PBB (un.org/en/observances/list-days-weeks).
// Valentine & Halloween: observansi budaya populer internasional, BUKAN hari resmi PBB
// atau pemerintah manapun — dicantumkan karena lazim disebut "hari internasional"
// dalam pemakaian sehari-hari, bukan klaim status resmi.
export const liburInternasional = [
  { bulan: 2, tanggal: 14, nama: 'Hari Valentine' },
  { bulan: 3, tanggal: 8, nama: 'Hari Perempuan Internasional (PBB)' },
  { bulan: 4, tanggal: 22, nama: 'Hari Bumi (PBB)' },
  { bulan: 10, tanggal: 31, nama: 'Halloween' },
];

export function getLiburNasional(tahun, bulan, tanggal) {
  const list = liburNasional[tahun];
  if (!list) return null;
  return list.find((h) => h.bulan === bulan && h.tanggal === tanggal) ?? null;
}

export function getLiburInternasional(bulan, tanggal) {
  return liburInternasional.find((h) => h.bulan === bulan && h.tanggal === tanggal) ?? null;
}
