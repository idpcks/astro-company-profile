import { describe, expect, test } from 'bun:test';
import { ROUTES, ANCHORS, blogPath, routeWithAnchor, clinicCardPath } from '@/lib/routes';

describe('ROUTES', () => {
  test('semua path diawali "/" dan tanpa garis miring di akhir', () => {
    for (const path of Object.values(ROUTES)) {
      expect(path.startsWith('/')).toBe(true);
      if (path !== '/') expect(path.endsWith('/')).toBe(false);
    }
  });

  test('home direpresentasikan sebagai "/"', () => {
    expect(ROUTES.home).toBe('/');
  });
});

describe('blogPath', () => {
  test('membentuk path detail artikel', () => {
    expect(blogPath('menjaga-jantung')).toBe('/blog/menjaga-jantung');
  });
});

describe('routeWithAnchor', () => {
  test('menambahkan anchor hanya bila diisi', () => {
    expect(routeWithAnchor(ROUTES.kemitraan, ANCHORS.kemitraanCsr)).toBe('/kemitraan#csr');
    expect(routeWithAnchor(ROUTES.kemitraan)).toBe('/kemitraan');
    expect(routeWithAnchor(ROUTES.kemitraan, '')).toBe('/kemitraan');
  });
});

describe('clinicCardPath', () => {
  test('menunjuk kartu klinik via anchor', () => {
    expect(clinicCardPath('klinik-anak')).toBe('/klinik#klinik-anak');
  });
});
