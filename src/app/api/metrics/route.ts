import { authorized, exposition } from '@/features/monitoring/metrics';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export async function GET(request: Request) {
    if (!authorized(request))
        return new Response('Not found', { status: 404 });
    return new Response(exposition(), { headers: { 'Content-Type': 'text/plain; version=0.0.4; charset=utf-8', 'Cache-Control': 'no-store' } });
}
