import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Header } from '@/components/layout/Header';
import { Container } from '@/components/layout/Section';
import { identity } from '@/features/auth/queries';
import { signOut } from '@/features/auth/actions';
import './globals.css';
export const metadata: Metadata = { title: { default: 'QuickServe — Good food, simply ordered', template: '%s | QuickServe' }, description: 'A small online ordering system for WST2 application monitoring, security and recovery.' };
export default async function RootLayout({ children }: {
    children: ReactNode;
}) {
    const user = await identity();
    return <html lang="en">
        <body>
            <Header user={user} signOut={signOut}/>
            {children}
            <footer className="border-t border-border">
                <Container className="flex flex-wrap justify-between gap-2 py-6 text-sm text-muted">
                    <span>QuickServe · WST2 classroom project</span>
                    <span>Sample orders only. No real payments.</span>
                </Container>
            </footer>
            {process.env.VERCEL === '1' && <><Analytics /><SpeedInsights /></>}
        </body>
    </html>;
}
