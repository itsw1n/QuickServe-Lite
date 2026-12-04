import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
export function Container({ children, className }: {
    children: ReactNode;
    className?: string;
}) {
    return <div data-ui="container" className={cn('mx-auto w-full max-w-6xl px-5 sm:px-8', className)}>
        {children}
    </div>;
}
export function Section({ children, className, id }: {
    children: ReactNode;
    className?: string;
    id?: string;
}) {
    return <section id={id} data-ui="section" className={cn('py-10 sm:py-14', className)}>
        {children}
    </section>;
}
