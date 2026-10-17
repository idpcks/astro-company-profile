import { describe, expect, test } from 'bun:test';
import { stripTrailingSlashes } from '@/lib/url';

describe('stripTrailingSlashes', () => {
  test('membuang semua garis miring di akhir', () => {
    expect(stripTrailingSlashes('/rs//')).toBe('/rs');
    expect(stripTrailingSlashes('https://x.example///')).toBe('https://x.example');
  });

  test('string berisi hanya slash menjadi kosong', () => {
    expect(stripTrailingSlashes('/')).toBe('');
    expect(stripTrailingSlashes('//')).toBe('');
  });

  test('tidak menyentuh karakter lain', () => {
    expect(stripTrailingSlashes('')).toBe('');
    expect(stripTrailingSlashes('/rs')).toBe('/rs');
    expect(stripTrailingSlashes('/rs/?x=1')).toBe('/rs/?x=1');
    expect(stripTrailingSlashes(' ')).toBe(' ');
  });

  test('setara dengan pola regex lama /\\/+$/', () => {
    const oldWay = (value: string): string => value.replace(/\/+$/, '');
    const inputs = ['', '/', '//', '///', '/rs', '/rs/', '/rs//', 'https://x.example/', 'a/b'];
    for (const input of inputs) {
      expect(stripTrailingSlashes(input)).toBe(oldWay(input));
    }
  });
});
