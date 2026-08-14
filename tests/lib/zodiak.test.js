import { describe, it, expect } from 'vitest';
import { getZodiak } from '../../src/lib/zodiak.js';

describe('zodiak', () => {
  const batas = [
    [[0, 19], 'Capricorn'], [[0, 20], 'Aquarius'],
    [[1, 18], 'Aquarius'], [[1, 19], 'Pisces'],
    [[2, 20], 'Pisces'], [[2, 21], 'Aries'],
    [[3, 19], 'Aries'], [[3, 20], 'Taurus'],
    [[4, 20], 'Taurus'], [[4, 21], 'Gemini'],
    [[5, 20], 'Gemini'], [[5, 21], 'Cancer'],
    [[6, 22], 'Cancer'], [[6, 23], 'Leo'],
    [[7, 22], 'Leo'], [[7, 23], 'Virgo'],
    [[8, 22], 'Virgo'], [[8, 23], 'Libra'],
    [[9, 22], 'Libra'], [[9, 23], 'Scorpio'],
    [[10, 21], 'Scorpio'], [[10, 22], 'Sagittarius'],
    [[11, 21], 'Sagittarius'], [[11, 22], 'Capricorn'],
    [[11, 31], 'Capricorn'],
  ];

  it.each(batas)('tanggal %s -> %s', ([month, day], expected) => {
    expect(getZodiak(new Date(2024, month, day))).toBe(expected);
  });
});
