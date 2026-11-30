import { proxyAdminApi } from '@/lib/admin-api-proxy';

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Params) {
  const { id } = await params;
  return proxyAdminApi(`/mobile-apps/${id}`, { method: 'PUT', body: await request.text() });
}

export async function DELETE(_request: Request, { params }: Params) {
  const { id } = await params;
  return proxyAdminApi(`/mobile-apps/${id}`, { method: 'DELETE' });
}
