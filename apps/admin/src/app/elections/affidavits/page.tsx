import { Badge, Card, CardDescription, CardHeader, CardTitle, PageHeader } from '@varnarc/ui';
import Link from 'next/link';
import { apiServerFetch } from '@/lib/api';

type Summary = {
  nominations: number;
  accepted: number;
  rejected: number;
  withdrawn: number;
  elections: number;
};

type Filters = {
  elections: { id: number; name: string; year: number }[];
  states: string[];
};

type Candidate = {
  id: string;
  name: string;
  party: string;
  status: string;
  state: string;
  constituency: string;
  election: string;
  house: string;
  pollKind: string;
  year: number;
  photoUrl: string | null;
  profileUrl: string;
};

type Query = {
  page?: string;
  electionId?: string;
  state?: string;
  status?: string;
  q?: string;
};

const STATUSES = ['Accepted', 'Rejected', 'Withdrawn'] as const;

function href(params: Query, overrides: Partial<Query> = {}) {
  const merged = { ...params, ...overrides };
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(merged)) {
    if (value?.trim()) qs.set(key, value.trim());
  }
  const encoded = qs.toString();
  return encoded ? `/elections/affidavits?${encoded}` : '/elections/affidavits';
}

function statusClass(status: string) {
  if (status === 'Accepted') return 'bg-emerald-100 text-emerald-800';
  if (status === 'Rejected') return 'bg-red-100 text-red-800';
  if (status === 'Withdrawn') return 'bg-amber-100 text-amber-800';
  return '';
}

export default async function CandidateAffidavitsPage({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const qs = new URLSearchParams({ page: String(page), limit: '25' });
  if (params.electionId) qs.set('electionId', params.electionId);
  if (params.state) qs.set('state', params.state);
  if (params.status) qs.set('status', params.status);
  if (params.q) qs.set('q', params.q);

  const [summary, filters, list] = await Promise.all([
    apiServerFetch<Summary>('/eci-affidavits/summary'),
    apiServerFetch<Filters>('/eci-affidavits/filters'),
    apiServerFetch<Candidate[]>(`/eci-affidavits/candidates?${qs.toString()}`),
  ]);

  const error = summary.error || filters.error || list.error;
  const rows = Array.isArray(list.data) ? list.data : [];
  const total = Number(list.meta?.total ?? 0);
  const pages = Math.max(1, Math.ceil(total / 25));
  const counts = summary.data;

  return (
    <div>
      <PageHeader
        title="Candidate affidavits"
        description="Election Commission candidate list for 2024–2026. Personal details and affidavit PDFs are not in this database yet."
        actions={<Badge>{total.toLocaleString()} matching</Badge>}
      />

      {counts ? (
        <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ['Elections', counts.elections],
            ['Candidates', counts.nominations],
            ['Accepted', counts.accepted],
            ['Rejected', counts.rejected],
            ['Withdrawn', counts.withdrawn],
          ].map(([label, value]) => (
            <Card key={String(label)}>
              <CardHeader>
                <CardDescription>{label}</CardDescription>
                <CardTitle>{Number(value).toLocaleString()}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : null}

      <form
        action="/elections/affidavits"
        className="mb-4 flex flex-wrap items-end gap-3 rounded-lg border border-[var(--varnarc-border)] bg-[var(--varnarc-surface)] p-4"
      >
        <label className="flex min-w-48 flex-col gap-1 text-xs text-[var(--varnarc-subtle)]">
          Election
          <select
            name="electionId"
            defaultValue={params.electionId ?? ''}
            className="rounded-md border border-[var(--varnarc-border)] bg-transparent px-2 py-2 text-sm text-[var(--varnarc-ink)]"
          >
            <option value="">All elections</option>
            {(filters.data?.elections ?? []).map((election) => (
              <option key={election.id} value={election.id}>
                {election.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex min-w-40 flex-col gap-1 text-xs text-[var(--varnarc-subtle)]">
          State
          <select
            name="state"
            defaultValue={params.state ?? ''}
            className="rounded-md border border-[var(--varnarc-border)] bg-transparent px-2 py-2 text-sm text-[var(--varnarc-ink)]"
          >
            <option value="">All states</option>
            {(filters.data?.states ?? []).map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </label>
        <label className="flex min-w-36 flex-col gap-1 text-xs text-[var(--varnarc-subtle)]">
          Status
          <select
            name="status"
            defaultValue={params.status ?? ''}
            className="rounded-md border border-[var(--varnarc-border)] bg-transparent px-2 py-2 text-sm text-[var(--varnarc-ink)]"
          >
            <option value="">All statuses</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
        <label className="flex min-w-52 flex-1 flex-col gap-1 text-xs text-[var(--varnarc-subtle)]">
          Name
          <input
            name="q"
            defaultValue={params.q ?? ''}
            placeholder="Search by candidate name"
            className="rounded-md border border-[var(--varnarc-border)] bg-transparent px-2 py-2 text-sm text-[var(--varnarc-ink)]"
          />
        </label>
        <button
          type="submit"
          className="rounded-md bg-[var(--varnarc-ink)] px-4 py-2 text-sm text-[var(--varnarc-surface)]"
        >
          Filter
        </button>
        <Link
          href="/elections/affidavits"
          className="px-2 py-2 text-sm text-[var(--varnarc-subtle)]"
        >
          Reset
        </Link>
      </form>

      {error ? (
        <Card>
          <CardHeader>
            <CardTitle>Unable to load candidates</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-[var(--varnarc-border)] bg-[var(--varnarc-surface)]">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-[var(--varnarc-border)] bg-[var(--varnarc-muted)] text-[var(--varnarc-subtle)]">
              <tr>
                <th className="px-4 py-3 font-medium">Candidate</th>
                <th className="px-4 py-3 font-medium">Party</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Constituency</th>
                <th className="px-4 py-3 font-medium">Election</th>
                <th className="px-4 py-3 font-medium">Affidavit</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-[var(--varnarc-border)]">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {row.photoUrl ? (
                        <img
                          src={row.photoUrl}
                          alt=""
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="h-10 w-10 rounded-full bg-[var(--varnarc-muted)]" />
                      )}
                      <div className="font-medium">{row.name}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3">{row.party}</td>
                  <td className="px-4 py-3">
                    <Badge className={statusClass(row.status)}>{row.status}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div>{row.constituency}</div>
                    <div className="text-xs text-[var(--varnarc-subtle)]">{row.state}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div>{row.election}</div>
                    <div className="text-xs text-[var(--varnarc-subtle)]">
                      {row.house} · {row.pollKind}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <a
                      href={row.profileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm underline"
                    >
                      ECI profile
                    </a>
                  </td>
                </tr>
              ))}
              {!rows.length ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[var(--varnarc-subtle)]">
                    No candidates match these filters.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      )}

      {pages > 1 ? (
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-[var(--varnarc-subtle)]">
            Page {page} of {pages.toLocaleString()}
          </span>
          <div className="flex gap-3">
            {page > 1 ? (
              <Link href={href(params, { page: String(page - 1) })}>Previous</Link>
            ) : null}
            {page < pages ? (
              <Link href={href(params, { page: String(page + 1) })}>Next</Link>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
