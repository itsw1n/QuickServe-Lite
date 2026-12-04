'use server';
import { redirect } from 'next/navigation';
import { configured } from '@/lib/supabase/env';
import { serverClient } from '@/lib/supabase/server';
import { record } from '@/features/monitoring/metrics';
export async function signIn(form: FormData) {
    if (!configured())
        redirect('/login?notice=setup');
    const email = String(form.get('email') ?? '').trim();
    const password = String(form.get('password') ?? '');
    if (email.length > 254 || !email.includes('@') || password.length < 1 || password.length > 256)
        redirect('/login?notice=invalid');
    const db = await serverClient();
    const start = performance.now();
    const { error } = await db.auth.signInWithPassword({ email, password });
    record('login', error ? 401 : 200, start);
    console.info(JSON.stringify({ event: 'login', outcome: error ? 'denied' : 'success' }));
    if (error)
        redirect('/login?notice=invalid');
    redirect('/');
}
export async function signOut() {
    if (configured()) {
        const db = await serverClient();
        await db.auth.signOut();
    }
    redirect('/');
}
