import { authorized, mode, record, setMode, orderCondition } from '@/features/monitoring/metrics';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export async function POST(request: Request) {
    if (!authorized(request))
        return new Response('Not found', { status: 404 });
    const operation = new URL(request.url).searchParams.get('mode');
    if (operation === 'healthy' || operation === 'slow' || operation === 'failed') {
        setMode(operation);
        return Response.json({ mode: operation });
    }
    if (operation !== null)
        return new Response('Invalid mode', { status: 400 });
    const start = performance.now();
    const ok = await orderCondition();
    const status = ok ? 200 : 503;
    record('demo', status, start);
    return Response.json({ mode: mode(), status: ok ? 'ok' : 'unavailable' }, { status });
}
