import { configured } from '@/lib/supabase/env';
import { serverClient } from '@/lib/supabase/server';
import { mode, record } from '@/features/monitoring/metrics';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export async function GET() {
    const start = performance.now();
    let status = 503;
    try {
        if (mode() === 'slow')
            await new Promise(r => setTimeout(r, 1500));
        if (mode() !== 'failed' && configured()) {
            const db = await serverClient();
            const { error } = await db.from('reviews').select('id').limit(1).abortSignal(AbortSignal.timeout(3000));
            if (!error)
                status = 200;
        }
    }
    catch { /* Health fails closed. */ }
    record('health', status, start);
    return Response.json({ status: status === 200 ? 'healthy' : 'unavailable' }, { status, headers: { 'Cache-Control': 'no-store' } });
}
