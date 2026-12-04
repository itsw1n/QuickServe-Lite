import 'server-only';
import { configured } from '@/lib/supabase/env';
import { serverClient } from '@/lib/supabase/server';
export type Review = {
    id: string;
    body: string;
    created_at: string;
};
export async function listReviews(): Promise<{
    rows: Review[];
    failed: boolean;
}> {
    if (!configured())
        return { rows: [], failed: false };
    const db = await serverClient();
    const { data, error } = await db.from('reviews').select('id,body,created_at').order('created_at', { ascending: false }).limit(5);
    return { rows: data ?? [], failed: Boolean(error) };
}
