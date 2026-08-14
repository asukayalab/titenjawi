import { describe, it, expect } from 'vitest';
import { getShioElemen } from '../../src/lib/shio.js';

describe('shio', () => {
  // Dicocokkan ke kalender Tionghoa asli (bukan cuma konsisten internal)
  const known = [
    [2019, 'Babi', 'Tanah'],
    [2020, 'Tikus', 'Logam'],
    [2021, 'Kerbau', 'Logam'],
    [2022, 'Macan', 'Air'],
    [2023, 'Kelinci', 'Air'],
    [2024, 'Naga', 'Kayu'],
    [2025, 'Ular', 'Kayu'],
    [2026, 'Kuda', 'Api'],
  ];

  it.each(known)('tahun %i -> shio %s, elemen %s', (year, shio, elemen) => {
    expect(getShioElemen(year)).toEqual({ shio, elemen });
  });

  it('siklus 12 tahun konsisten (2008 = 2020 - 12 tahun)', () => {
    expect(getShioElemen(2008).shio).toBe(getShioElemen(2020).shio);
  });
});
