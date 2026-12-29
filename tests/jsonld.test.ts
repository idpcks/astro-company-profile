import { describe, expect, test } from 'bun:test';
import { serializeJsonLd } from '@/lib/jsonld';

describe('serializeJsonLd', () => {
  test('meng-escape karakter yang bisa menutup tag script', () => {
    const out = serializeJsonLd({ name: '</script><img src=x onerror=alert(1)> & co' });
    expect(out).not.toContain('</script>');
    expect(out).not.toContain('<');
    expect(out).not.toContain('>');
    expect(out).not.toContain('&');
    expect(out).toContain('\\u003c/script\\u003e');
  });

  test('tetap JSON valid saat di-parse kembali', () => {
    const payload = [{ '@type': 'Organization', name: 'RS A & B <C>' }];
    const parsed = JSON.parse(serializeJsonLd(payload));
    expect(parsed).toEqual(payload);
  });

  test('meng-escape U+2028 dan U+2029', () => {
    const out = serializeJsonLd({ text: 'a\u2028b\u2029c' });
    expect(out).toContain('\\u2028');
    expect(out).toContain('\\u2029');
    expect(out).not.toContain('\u2028');
    expect(out).not.toContain('\u2029');
  });
});
