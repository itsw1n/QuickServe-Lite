'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { serverClient } from '@/lib/supabase/server';
import { identity } from '@/features/auth/queries';
import { products, statuses } from './catalog';
import { record, orderCondition } from '@/features/monitoring/metrics';
export async function placeOrder(form: FormData) {
    const user = await identity();
    if (!user)
        redirect('/login');
    const id = String(form.get('product') ?? '');
    const item = products.find(p => p.id === id);
    if (!item)
        redirect('/?notice=invalid');
    const start = performance.now();
    if (!(await orderCondition())) {
        record('order', 503, start);
        redirect('/?notice=failed');
    }
    const db = await serverClient();
    const { error } = await db.from('orders').insert({ customer_id: user.id, product_id: item.id });
    record('order', error ? 500 : 201, start);
    if (error)
        redirect('/?notice=failed');
    revalidatePath('/admin');
    redirect('/?notice=ordered');
}
export async function updateStatus(form: FormData) {
    const user = await identity();
    if (user?.role !== 'admin')
        redirect('/login?notice=denied');
    const id = String(form.get('id') ?? '');
    const status = String(form.get('status') ?? '');
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id) || !statuses.some(s => s === status))
        redirect('/admin?notice=invalid');
    const db = await serverClient();
    const start = performance.now();
    const { error, data } = await db.from('orders').update({ status }).eq('id', id).select('id').maybeSingle();
    record('admin_update', error ? 500 : data ? 200 : 404, start);
    revalidatePath('/admin');
    redirect('/admin?notice=' + (error || !data ? 'failed' : 'saved'));
}
