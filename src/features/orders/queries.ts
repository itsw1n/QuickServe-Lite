import 'server-only';
import { serverClient } from '@/lib/supabase/server';
import { identity } from '@/features/auth/queries';
export type Order = {
    id: string;
    product_id: string;
    status: string;
    created_at: string;
};
export async function listOrders(): Promise<{
    rows: Order[];
    failed: boolean;
}> {
    if ((await identity())?.role !== 'admin')
        return { rows: [], failed: true };
    const db = await serverClient();
    const { data, error } = await db.from('orders').select('id,product_id,status,created_at').order('created_at', { ascending: false }).limit(100);
    return { rows: data ?? [], failed: Boolean(error) };
}
