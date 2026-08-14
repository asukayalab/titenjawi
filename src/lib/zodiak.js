// Cutoff akhir tiap tanda zodiak, diurutkan sepanjang tahun (bulan 1-indexed)
const ZODIAK_CUTOFFS = [
  { month: 1, day: 19, name: 'Capricorn' },
  { month: 2, day: 18, name: 'Aquarius' },
  { month: 3, day: 20, name: 'Pisces' },
  { month: 4, day: 19, name: 'Aries' },
  { month: 5, day: 20, name: 'Taurus' },
  { month: 6, day: 20, name: 'Gemini' },
  { month: 7, day: 22, name: 'Cancer' },
  { month: 8, day: 22, name: 'Leo' },
  { month: 9, day: 22, name: 'Virgo' },
  { month: 10, day: 22, name: 'Libra' },
  { month: 11, day: 21, name: 'Scorpio' },
  { month: 12, day: 21, name: 'Sagittarius' },
  { month: 12, day: 31, name: 'Capricorn' },
];

export function getZodiak(date) {
  const value = (date.getMonth() + 1) * 100 + date.getDate();
  const cutoff = ZODIAK_CUTOFFS.find((z) => z.month * 100 + z.day >= value);
  return cutoff.name;
}
