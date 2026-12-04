import 'server-only';
import { configured } from '@/lib/supabase/env';
import { serverClient } from '@/lib/supabase/server';
export async function identity() {
    if (!configured())
        return null;
    const db = await serverClient();
    const { data, error } = await db.auth.getClaims();
    const sub = data?.claims?.sub;
    if (error || typeof sub !== 'string')
        return null;
    const { data: profile } = await db.from('profiles').select('role').eq('id', sub).maybeSingle();
    return { id: sub, role: profile?.role === 'admin' ? 'admin' as const : 'customer' as const };
}
