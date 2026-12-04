import Link from 'next/link';
import { Container } from './Section';
export function Header({ user, signOut }: {
    user: {
        role: string;
    } | null;
    signOut: () => Promise<void>;
}) {
    return <header className="border-b border-border bg-background">
        <Container className="flex min-h-18 flex-wrap items-center justify-between gap-3 py-4">
            <Link href="/" className="font-display text-2xl font-bold tracking-tight">QuickServe<span className="text-accent">.</span></Link>
            <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-4 text-sm font-semibold sm:gap-6">
                <Link href="/#menu">Menu</Link>
                <Link href="/#reviews">Reviews</Link>
                {user?.role === 'admin' && <Link href="/admin">Orders</Link>}
                {user ? <form action={signOut}>
                    <button className="text-accent underline-offset-4 hover:underline">Sign out</button>
                </form> : <Link href="/login" className="rounded-md border border-primary px-3 py-2">Sign in</Link>}
            </nav>
        </Container>
    </header>;
}
