import type { ReactNode } from 'react';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';

export function PageShell({
  title,
  description,
  breadcrumbs,
  illustration,
  illustrationPercent,
  heroExtra,
  children,
}: {
  title: string;
  description?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  illustration?: ReactNode;
  /** Width of the hero image as a percentage of the hero row. */
  illustrationPercent?: number | null;
  heroExtra?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="w-full bg-[var(--vn-surface)]">
      <div className="site-container py-8 sm:py-10">
        {breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} /> : null}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--vn-ink)] sm:text-3xl">
              {title}
            </h1>
            {description ? (
              <p className="mt-2 max-w-3xl text-sm text-[var(--vn-subtle)] sm:text-base">
                {description}
              </p>
            ) : null}
            {heroExtra}
          </div>
          {illustration ? (
            illustrationPercent != null ? (
              <div
                className="mx-auto w-full sm:mx-0 sm:pt-1 [&_img]:h-auto [&_img]:w-full [&_svg]:h-auto [&_svg]:w-full [&_svg]:max-w-none"
                style={{ width: `min(100%, ${illustrationPercent}%)`, maxWidth: '100%' }}
              >
                {illustration}
              </div>
            ) : (
              <div className="shrink-0 sm:pt-1">{illustration}</div>
            )
          ) : null}
        </div>
        <div className="mt-8">{children}</div>
      </div>
    </main>
  );
}
