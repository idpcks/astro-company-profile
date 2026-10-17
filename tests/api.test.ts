import { afterEach, describe, expect, test } from 'bun:test';
import { ApiError, API_ENDPOINTS, apiFetch, resolveApiUrl } from '@/lib/api';

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
  delete process.env.PUBLIC_API_URL;
});

describe('resolveApiUrl', () => {
  test('tanpa PUBLIC_API_URL mengembalikan path relatif', () => {
    expect(resolveApiUrl(API_ENDPOINTS.posts)).toBe('/api/v1/posts');
  });

  test('dengan PUBLIC_API_URL menghasilkan URL absolut tanpa slash ganda', () => {
    process.env.PUBLIC_API_URL = 'https://api.example.com/';
    expect(resolveApiUrl('/api/v1/posts')).toBe('https://api.example.com/api/v1/posts');
  });

  test('beberapa garis miring di akhir tetap dinormalisasi', () => {
    process.env.PUBLIC_API_URL = 'https://api.example.com///';
    expect(resolveApiUrl('/api/v1/posts')).toBe('https://api.example.com/api/v1/posts');
  });

  test('base dengan subfolder dipertahankan', () => {
    process.env.PUBLIC_API_URL = 'https://api.example.com/base/';
    expect(resolveApiUrl('/api/v1/posts')).toBe('https://api.example.com/base/api/v1/posts');
  });
});

describe('apiFetch', () => {
  test('mengirim header JSON dan mem-parse body', async () => {
    let captured: Parameters<typeof fetch>[1];
    globalThis.fetch = (async (_url: string, init?: Parameters<typeof fetch>[1]) => {
      captured = init;
      return new Response(JSON.stringify({ data: [] }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }) as unknown as typeof fetch;

    const result = await apiFetch<{ data: unknown[] }>('/api/v1/posts');
    expect(result).toEqual({ data: [] });
    expect(captured?.headers).toMatchObject({
      'Content-Type': 'application/json',
      Accept: 'application/json',
    });
  });

  test('status non-2xx dilempar sebagai ApiError dengan status HTTP', async () => {
    globalThis.fetch = (async () =>
      new Response('boom', { status: 500, statusText: 'Internal Server Error' })) as unknown as typeof fetch;

    let caught: unknown;
    try {
      await apiFetch('/api/v1/posts');
    } catch (error) {
      caught = error;
    }
    expect(caught).toBeInstanceOf(ApiError);
    expect((caught as ApiError).status).toBe(500);
  });

  test('body bukan JSON dikembalikan sebagai null, bukan error', async () => {
    globalThis.fetch = (async () =>
      new Response('not json', { status: 200 })) as unknown as typeof fetch;
    expect(await apiFetch('/api/v1/posts')).toBeNull();
  });

  test('kegagalan jaringan menjadi ApiError tanpa status', async () => {
    globalThis.fetch = (async () => {
      throw new TypeError('fetch failed');
    }) as unknown as typeof fetch;

    let caught: unknown;
    try {
      await apiFetch('/api/v1/posts');
    } catch (error) {
      caught = error;
    }
    expect(caught).toBeInstanceOf(ApiError);
    expect((caught as ApiError).status).toBeUndefined();
  });
});
