import { describe, expect, it } from 'vitest';
import { getSiteUrl } from '../../src/config/app-domain';

describe('getSiteUrl', () => {
  it.each([
    ['notas.example.com', 'https://notas.example.com'],
    ['  Notas.Example.com ', 'https://notas.example.com'],
    ['example.com', 'https://example.com'],
  ])('builds the public URL from %j', (domain, expected) => {
    expect(getSiteUrl(domain)).toBe(expected);
  });

  it.each([undefined, '', '   '])('rejects a missing domain: %j', (domain) => {
    expect(() => getSiteUrl(domain)).toThrow('APP_DOMAIN is not defined');
  });

  it.each([
    'https://example.com',
    'example.com/blog',
    'example.com:8080',
    'localhost',
    '-bad.example.com',
    'bad_name.example.com',
    'example..com',
  ])('rejects an invalid domain: %j', (domain) => {
    expect(() => getSiteUrl(domain)).toThrow('APP_DOMAIN is not valid');
  });
});
