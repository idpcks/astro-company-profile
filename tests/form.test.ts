import { afterEach, describe, expect, test } from 'bun:test';
import { submitContact, type ContactMessage } from '@/lib/form';

const originalFetch = globalThis.fetch;

const message: ContactMessage = {
  name: 'Budi',
  email: 'budi@example.com',
  message: 'Halo',
  consent: true,
};

afterEach(() => {
  globalThis.fetch = originalFetch;
});

describe('submitContact', () => {
  test('honeypot terisi: dianggap sukses tanpa memanggil jaringan', async () => {
    let called = false;
    globalThis.fetch = (async () => {
      called = true;
      return new Response('{}', { status: 200 });
    }) as unknown as typeof fetch;

    expect(await submitContact(message, 'bot')).toEqual({ ok: true });
    expect(called).toBe(false);
  });

  test('balasan sukses provider ({ success: "true" }) → ok', async () => {
    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ success: 'true' }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })) as unknown as typeof fetch;

    expect(await submitContact(message)).toEqual({ ok: true });
  });

  test('balasan eksplisit gagal ({ success: false }) → tidak ok', async () => {
    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ success: false }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })) as unknown as typeof fetch;

    expect(await submitContact(message)).toEqual({ ok: false });
  });

  test('error jaringan dilaporkan sebagai { ok: false }, bukan throw', async () => {
    globalThis.fetch = (async () => {
      throw new TypeError('fetch failed');
    }) as unknown as typeof fetch;

    expect(await submitContact(message)).toEqual({ ok: false });
  });
});
