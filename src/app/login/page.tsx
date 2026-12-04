import { Container, Section } from '@/components/layout/Section';
import { Button } from '@/components/common/Button';
import { signIn } from '@/features/auth/actions';
import { configured } from '@/lib/supabase/env';
export const metadata = { title: 'Sign in' };
export default async function Login({ searchParams }: {
    searchParams: Promise<{
        notice?: string | string[];
    }>;
}) {
    const { notice } = await searchParams;
    return <main>
        <Section>
            <Container className="grid min-h-[65vh] items-center gap-10 md:grid-cols-2">
                <div>
                    <p className="text-xs font-semibold tracking-widest text-accent">QUICKSERVE ACCOUNT</p>
                    <h1 className="mt-3 font-display text-5xl tracking-tight sm:text-6xl">Welcome back.</h1>
                    <p className="mt-4 max-w-sm leading-relaxed text-muted">Sign in to order a meal or manage the kitchen’s orders.</p>
                </div>
                <div className="w-full max-w-md rounded-lg border border-border bg-surface p-6 sm:p-8">
                    <h2 className="font-display text-2xl font-bold">Sign in</h2>
                    <p className="mt-2 text-sm text-muted">Use your classroom test account.</p>
                    {(!configured() || notice) && <p role="status" className="mt-4 rounded-md border border-border bg-tint p-3 text-sm">
                        {!configured() || notice === 'setup' ? 'Supabase must be configured first.' : notice === 'denied' ? 'Administrator access is required.' : 'Sign-in failed. Check your credentials.'}
                    </p>}
                    <form action={signIn} className="mt-6 space-y-4">
                        <div className="space-y-2">
                            <label htmlFor="email">Email address</label>
                            <input id="email" name="email" type="email" autoComplete="email" maxLength={254} required/>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="password">Password</label>
                            <input id="password" name="password" type="password" autoComplete="current-password" maxLength={256} required/>
                        </div>
                        <Button className="w-full" disabled={!configured()}>Sign in</Button>
                    </form>
                </div>
            </Container>
        </Section>
    </main>;
}
