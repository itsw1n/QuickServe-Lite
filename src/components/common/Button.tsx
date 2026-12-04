import type { ButtonHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/cn';
const styles = cva('inline-flex min-h-11 items-center justify-center rounded-md px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50', { variants: { variant: { primary: 'bg-primary text-white hover:bg-primary-hover', secondary: 'border border-border bg-surface text-foreground hover:bg-tint' } }, defaultVariants: { variant: 'primary' } });
export function Button({ className, variant, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof styles>) {
    return <button className={cn(styles({ variant }), className)} {...props}/>;
}
