export const WEB_PREFIX = '/web';

const RESERVED_EXACT = new Set([
  '/favicon.ico',
  '/robots.txt',
  '/ads.txt',
  '/sitemap.xml',
  '/manifest.webmanifest',
  '/sw.js',
]);

function splitHref(href: string) {
  const hashIndex = href.indexOf('#');
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : '';
  const withoutHash = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const queryIndex = withoutHash.indexOf('?');
  const query = queryIndex >= 0 ? withoutHash.slice(queryIndex) : '';
  const pathname = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;
  return { pathname: pathname || '/', query, hash };
}

export function isReservedRootPath(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (RESERVED_EXACT.has(path) || RESERVED_EXACT.has(pathname)) return true;
  if (path === WEB_PREFIX || path.startsWith(`${WEB_PREFIX}/`)) return true;
  if (path.startsWith('/_next') || path.startsWith('/api') || path.startsWith('/auth')) return true;
  if (path.startsWith('/sitemap/')) return true;
  const last = path.split('/').pop() ?? '';
  return last.includes('.');
}

export function fromWebPath(pathname: string): string {
  const path = pathname || '/';
  if (path === WEB_PREFIX || path === `${WEB_PREFIX}/`) return '/';
  if (path.startsWith(`${WEB_PREFIX}/`)) return path.slice(WEB_PREFIX.length) || '/';
  return path;
}

export function toWebPath(href: string): string {
  if (!href) return href;
  if (
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    href.startsWith('#') ||
    href.startsWith('?')
  ) {
    return href;
  }
  if (!href.startsWith('/')) return href;

  const { pathname, query, hash } = splitHref(href);
  if (pathname === '/') return `${WEB_PREFIX}${query}${hash}`;
  if (isReservedRootPath(pathname)) return href;
  return `${WEB_PREFIX}${pathname}${query}${hash}`;
}

export function toPublicCanonical(value: string, baseUrl?: string): string {
  const trimmed = value.trim();
  if (!trimmed) return trimmed;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    try {
      const url = new URL(trimmed);
      url.pathname = toWebPath(url.pathname);
      return url.toString();
    } catch {
      return trimmed;
    }
  }
  const path = toWebPath(trimmed.startsWith('/') ? trimmed : `/${trimmed}`);
  return baseUrl ? `${baseUrl.replace(/\/$/, '')}${path}` : path;
}

export function prefixSitemapXml(xml: string): string {
  return xml.replace(/<loc>([^<]+)<\/loc>/g, (full, loc: string) => {
    try {
      const url = new URL(loc);
      if (url.pathname === '/sitemap.xml' || url.pathname.startsWith('/sitemap/')) return full;
      url.pathname = toWebPath(url.pathname);
      return `<loc>${url.toString()}</loc>`;
    } catch {
      return full;
    }
  });
}
