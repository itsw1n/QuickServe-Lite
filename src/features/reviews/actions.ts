'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { identity } from '@/features/auth/queries';
import { serverClient } from '@/lib/supabase/server';
import { record } from '@/features/monitoring/metrics';
export async function submitReview(form: FormData) {
    const user = await identity();
    if (!user)
        redirect('/login');
    const body = String(form.get('body') ?? '').trim();
    if (body.length < 1 || body.length > 300)
        redirect('/?notice=invalid#reviews');
    const db = await serverClient();
    const start = performance.now();
    const { error } = await db.from('reviews').insert({ author_id: user.id, body });
    record('review', error ? 500 : 201, start);
    revalidatePath('/');
    redirect('/?notice=' + (error ? 'failed' : 'reviewed') + '#reviews');
}
