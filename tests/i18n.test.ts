import { describe, expect, test } from 'bun:test';
import {
  basePath,
  getLangFromUrl,
  languages,
  localePath,
  alternatePath,
  stripBase,
  tFactory,
  localized,
  defaultLang,
} from '@/i18n';

describe('basePath', () => {
  test('tidak pernah menyisakan garis miring di akhir', () => {
    expect(basePath.endsWith('/')).toBe(false);
  });
});

describe('stripBase', () => {
  test('mengembalikan path apa adanya saat deploy di root', () => {
    expect(stripBase('/about')).toBe('/about');
    expect(stripBase('/')).toBe('/');
    expect(stripBase('')).toBe('');
  });
});

describe('getLangFromUrl', () => {
  test('locale tanpa prefix dianggap default (id)', () => {
    expect(getLangFromUrl(new URL('https://example.com/about'))).toBe(defaultLang);
    expect(getLangFromUrl(new URL('https://example.com/'))).toBe('id');
  });

  test('prefix /en dikenali', () => {
    expect(getLangFromUrl(new URL('https://example.com/en/about'))).toBe('en');
    expect(getLangFromUrl(new URL('https://example.com/en'))).toBe('en');
  });

  test('segment yang mirip locale tapi bukan anggota kamus tetap default', () => {
    expect(getLangFromUrl(new URL('https://example.com/EN/about'))).toBe('id');
    expect(getLangFromUrl(new URL('https://example.com/english'))).toBe('id');
  });
});

describe('localePath', () => {
  test('id tanpa prefix, en berprefix', () => {
    expect(localePath('/about', 'id')).toBe(`${basePath}/about`);
    expect(localePath('/about', 'en')).toBe(`${basePath}/en/about`);
  });

  test('root tetap "/" untuk id dan "/en" untuk en', () => {
    expect(localePath('/', 'id')).toBe(`${basePath}/`);
    expect(localePath('/', 'en')).toBe(`${basePath}/en`);
  });

  test('tidak menggandakan prefix locale', () => {
    expect(localePath('/en/about', 'en')).toBe(`${basePath}/en/about`);
    expect(localePath('/en', 'en')).toBe(`${basePath}/en`);
  });
});

describe('alternatePath', () => {
  test('menambah dan melepas prefix locale', () => {
    expect(alternatePath('/about', 'en')).toBe(`${basePath}/en/about`);
    expect(alternatePath('/en/about', 'id')).toBe(`${basePath}/about`);
  });

  test('root lintas locale', () => {
    expect(alternatePath('/', 'en')).toBe(`${basePath}/en`);
    expect(alternatePath('/en', 'id')).toBe(`${basePath}/`);
  });
});

describe('tFactory', () => {
  test('mengembalikan teks sesuai locale', () => {
    const tId = tFactory('id');
    const tEn = tFactory('en');
    expect(tId('page.title.home')).toBe('Beranda');
    expect(tEn('page.title.home')).toBe('Home');
    expect(tEn('page.title.about')).toBe('About Us');
  });

  test('key tak dikenal dikembalikan apa adanya (fallback terakhir)', () => {
    const t = tFactory('en');
    expect(t('key.tidak.ada' as Parameters<typeof t>[0])).toBe('key.tidak.ada');
  });
});

describe('languages & localized', () => {
  test('dua locale terdaftar', () => {
    expect(Object.keys(languages)).toEqual(['id', 'en']);
  });

  test('localized memilih nilai sesuai bahasa', () => {
    expect(localized({ id: 'Halo', en: 'Hello' }, 'en')).toBe('Hello');
    expect(localized({ id: 'Halo', en: 'Hello' }, 'id')).toBe('Halo');
  });
});
