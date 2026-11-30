import { proxyAdminApi } from '@/lib/admin-api-proxy';

export async function GET(request: Request) {
  const query = new URL(request.url).search;
  return proxyAdminApi(`/mobile-apps${query}`);
}

export async function POST(request: Request) {
  return proxyAdminApi('/mobile-apps', { method: 'POST', body: await request.text() });
}
