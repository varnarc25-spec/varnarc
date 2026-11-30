'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export type MobileAppRow = {
  id: string;
  name: string;
  slug: string;
  platform: 'ANDROID' | 'IOS';
  packageName: string;
  storeUrl: string | null;
  iconUrl: string | null;
  description: string | null;
  isPublished: boolean;
  sortOrder: number;
};

const inputClass =
  'h-10 w-full rounded-md border border-[var(--varnarc-border)] bg-[var(--varnarc-surface)] px-3 text-sm';

const emptyForm = {
  name: '',
  slug: '',
  platform: 'ANDROID' as 'ANDROID' | 'IOS',
  packageName: '',
  storeUrl: '',
  iconUrl: '',
  description: '',
  isPublished: false,
  sortOrder: 0,
};

function payload(form: typeof emptyForm) {
  return {
    name: form.name.trim(),
    slug: form.slug.trim(),
    platform: form.platform,
    packageName: form.packageName.trim(),
    storeUrl: form.storeUrl.trim() || null,
    iconUrl: form.iconUrl.trim() || null,
    description: form.description.trim() || null,
    isPublished: form.isPublished,
    sortOrder: Number(form.sortOrder) || 0,
  };
}

export function MobileAppsManager({ apps }: { apps: MobileAppRow[] }) {
  const router = useRouter();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function edit(row: MobileAppRow) {
    setEditingId(row.id);
    setForm({
      name: row.name,
      slug: row.slug,
      platform: row.platform,
      packageName: row.packageName,
      storeUrl: row.storeUrl ?? '',
      iconUrl: row.iconUrl ?? '',
      description: row.description ?? '',
      isPublished: row.isPublished,
      sortOrder: row.sortOrder,
    });
    setError(null);
  }

  async function save() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(
        editingId ? `/api/admin/mobile-apps/${editingId}` : '/api/admin/mobile-apps',
        {
          method: editingId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload(form)),
        },
      );
      const json = (await res.json()) as { error?: { message?: string } };
      if (!res.ok) throw new Error(json.error?.message || 'Could not save mobile app');
      setForm(emptyForm);
      setEditingId(null);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save mobile app');
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm('Delete this mobile app?')) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/mobile-apps/${id}`, { method: 'DELETE' });
      const json = (await res.json()) as { error?: { message?: string } };
      if (!res.ok) throw new Error(json.error?.message || 'Could not delete mobile app');
      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete mobile app');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <form
        className="grid gap-3 rounded-lg border border-[var(--varnarc-border)] bg-[var(--varnarc-surface)] p-4 md:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault();
          void save();
        }}
      >
        <input
          className={inputClass}
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className={inputClass}
          placeholder="slug"
          value={form.slug}
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
          required
        />
        <select
          className={inputClass}
          value={form.platform}
          onChange={(e) => setForm({ ...form, platform: e.target.value as 'ANDROID' | 'IOS' })}
        >
          <option value="ANDROID">Android</option>
          <option value="IOS">iOS</option>
        </select>
        <input
          className={inputClass}
          placeholder="Package or bundle id"
          value={form.packageName}
          onChange={(e) => setForm({ ...form, packageName: e.target.value })}
          required
        />
        <input
          className={inputClass}
          placeholder="Store URL"
          value={form.storeUrl}
          onChange={(e) => setForm({ ...form, storeUrl: e.target.value })}
        />
        <input
          className={inputClass}
          placeholder="Icon URL"
          value={form.iconUrl}
          onChange={(e) => setForm({ ...form, iconUrl: e.target.value })}
        />
        <textarea
          className="min-h-20 rounded-md border border-[var(--varnarc-border)] bg-[var(--varnarc-surface)] px-3 py-2 text-sm md:col-span-2"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.isPublished}
            onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
          />
          Published
        </label>
        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={busy}
            className="rounded-md bg-[var(--varnarc-brand)] px-3 py-2 text-sm text-white disabled:opacity-60"
          >
            {editingId ? 'Update app' : 'Add app'}
          </button>
          {editingId ? (
            <button
              type="button"
              className="rounded-md border border-[var(--varnarc-border)] px-3 py-2 text-sm"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
            >
              Cancel
            </button>
          ) : null}
        </div>
      </form>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <div className="overflow-x-auto rounded-lg border border-[var(--varnarc-border)] bg-[var(--varnarc-surface)]">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-[var(--varnarc-border)] bg-[var(--varnarc-muted)] text-[var(--varnarc-subtle)]">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Platform</th>
              <th className="px-4 py-3 font-medium">Package</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium" />
            </tr>
          </thead>
          <tbody>
            {apps.map((row) => (
              <tr key={row.id} className="border-b border-[var(--varnarc-border)]">
                <td className="px-4 py-3">
                  <div className="font-medium">{row.name}</div>
                  <div className="font-mono text-xs text-[var(--varnarc-subtle)]">{row.slug}</div>
                </td>
                <td className="px-4 py-3">{row.platform === 'IOS' ? 'iOS' : 'Android'}</td>
                <td className="px-4 py-3 font-mono text-xs">{row.packageName}</td>
                <td className="px-4 py-3">{row.isPublished ? 'Published' : 'Draft'}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    className="mr-3 text-[var(--varnarc-brand)]"
                    onClick={() => edit(row)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="text-red-600"
                    onClick={() => void remove(row.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {!apps.length ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-[var(--varnarc-subtle)]">
                  No mobile apps yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
