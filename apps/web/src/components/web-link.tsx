import NextLink from 'next/link';
import type { ComponentProps } from 'react';
import { toWebPath } from '@/lib/web-path';

type LinkProps = ComponentProps<typeof NextLink>;

function prefixHref(href: LinkProps['href']): LinkProps['href'] {
  if (typeof href === 'string') return toWebPath(href);
  if (href && typeof href === 'object' && typeof href.pathname === 'string') {
    return { ...href, pathname: toWebPath(href.pathname) };
  }
  return href;
}

export default function Link({ href, ...props }: LinkProps) {
  return <NextLink href={prefixHref(href)} {...props} />;
}
