import { describe, expect, it } from 'vitest';
import {
  fromWebPath,
  isReservedRootPath,
  prefixSitemapXml,
  toPublicCanonical,
  toWebPath,
} from '@/lib/web-path';

describe('web path prefix', () => {
  it('moves the homepage to /web', () => {
    expect(toWebPath('/')).toBe('/web');
    expect(toWebPath('/?utm=1')).toBe('/web?utm=1');
    expect(fromWebPath('/web')).toBe('/');
  });

  it('prefixes public pages and leaves reserved routes alone', () => {
    expect(toWebPath('/calculators')).toBe('/web/calculators');
    expect(toWebPath('/finance/loans?x=1#emi')).toBe('/web/finance/loans?x=1#emi');
    expect(toWebPath('/auth/login')).toBe('/auth/login');
    expect(toWebPath('/api/user/preferences')).toBe('/api/user/preferences');
    expect(toWebPath('/brand/logo.png')).toBe('/brand/logo.png');
    expect(toWebPath('/web/articles')).toBe('/web/articles');
    expect(isReservedRootPath('/robots.txt')).toBe(true);
  });

  it('strips /web for internal path checks', () => {
    expect(fromWebPath('/web/construction/prices')).toBe('/construction/prices');
    expect(fromWebPath('/calculators')).toBe('/calculators');
  });

  it('rewrites canonical URLs and sitemap locs', () => {
    expect(toPublicCanonical('/articles')).toBe('/web/articles');
    expect(toPublicCanonical('https://varnarc.com/calculators')).toBe(
      'https://varnarc.com/web/calculators',
    );
    expect(toPublicCanonical('https://varnarc.com/')).toBe('https://varnarc.com/web');
    expect(
      prefixSitemapXml(
        '<urlset><url><loc>https://varnarc.com/articles</loc></url><url><loc>https://varnarc.com/</loc></url></urlset>',
      ),
    ).toContain('https://varnarc.com/web/articles');
    expect(
      prefixSitemapXml(
        '<urlset><url><loc>https://varnarc.com/articles</loc></url><url><loc>https://varnarc.com/</loc></url></urlset>',
      ),
    ).toContain('https://varnarc.com/web');
  });
});
