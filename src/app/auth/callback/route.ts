import { NextResponse } from 'next/server';
import { serverClient } from '@/lib/supabase/server';
export async function GET(request: Request) {
    const url = new URL(request.url);
    const origin = process.env.APP_ORIGIN;
    if (!origin || url.origin !== origin)
        return new Response('Invalid callback origin', { status: 400 });
    const code = url.searchParams.get('code');
    if (code) {
        const db = await serverClient();
        const { error } = await db.auth.exchangeCodeForSession(code);
        if (!error)
            return NextResponse.redirect(new URL('/', origin));
    }
    return NextResponse.redirect(new URL('/login?notice=invalid', origin));
}
