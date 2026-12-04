import Image from 'next/image';
import Link from 'next/link';
import { Container, Section } from '@/components/layout/Section';
import { Button } from '@/components/common/Button';
import { products, peso } from '@/features/orders/catalog';
import { placeOrder } from '@/features/orders/actions';
import { submitReview } from '@/features/reviews/actions';
import { listReviews } from '@/features/reviews/queries';
import { identity } from '@/features/auth/queries';
import { configured } from '@/lib/supabase/env';
const notices: Record<string, string> = { ordered: 'Your order has been placed.', reviewed: 'Thank you. Your review is now visible.', failed: 'The request failed. Please try again later.', invalid: 'Please check your input.' };
export default async function Home({ searchParams }: {
    searchParams: Promise<{
        notice?: string | string[];
    }>;
}) {
    const [{ notice }, user, reviews] = await Promise.all([searchParams, identity(), listReviews()]);
    return <main>
        <Section className="pb-8 sm:pb-10">
            <Container>
                <div data-ui="hero" className="grid items-center gap-8 md:grid-cols-[1.2fr_0.8fr]">
                    <div>
                        <p className="mb-4 text-sm font-semibold tracking-widest text-accent">THE NEIGHBORHOOD KITCHEN</p>
                        <h1 className="max-w-xl font-display text-5xl leading-[1.05] tracking-tight sm:text-7xl">Good food.<br />Simply ordered.</h1>
                        <p className="mt-5 max-w-md text-base leading-relaxed text-muted">Three kitchen favorites, made to order. Choose your meal and send it straight to the kitchen.</p>
                        <a href="#menu" className="mt-6 inline-flex min-h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-hover">Explore the menu</a>
                    </div>
                    <div className="overflow-hidden rounded-lg bg-tint">
                        <Image src="/hero.svg" alt="Illustrated overhead place setting with a plate of pasta, fork and herbs" width={540} height={360} priority className="h-auto w-full"/>
                    </div>
                </div>
                {!configured() && <p className="mt-6 rounded-md border border-border bg-surface p-3 text-sm text-muted">Preview mode: configure Supabase to enable sign-in, orders and reviews.</p>}
                {typeof notice === 'string' && Object.hasOwn(notices, notice) && <p role="status" className="mt-5 rounded-md border border-border bg-surface p-3 text-sm">
                    {notices[notice]}
                </p>}
            </Container>
        </Section>
        <Section id="menu" className="border-t border-border">
            <Container>
                <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
                    <div>
                        <p className="text-xs font-semibold tracking-widest text-accent">TODAY’S PICKS</p>
                        <h2 className="mt-2 font-display text-3xl sm:text-4xl">The short menu</h2>
                    </div>
                    <p className="text-sm text-muted">3 dishes · prices in PHP</p>
                </div>
                <div className="grid gap-5 sm:grid-cols-3">
                    {products.map(p => <article key={p.id} className="flex flex-col overflow-hidden rounded-lg border border-border bg-surface">
                        <Image src={p.image} alt={p.name + ' illustration'} width={480} height={300} className="aspect-[8/5] w-full object-cover"/>
                        <div className="flex flex-1 flex-col p-5">
                            <p className="text-[11px] font-semibold tracking-wide text-muted">
                                {p.detail}
                            </p>
                            <div className="mt-2 flex items-baseline justify-between gap-2">
                                <h3 className="font-display text-xl font-bold">
                                    {p.name}
                                </h3>
                                <span className="font-semibold">
                                    {peso(p.price)}
                                </span>
                            </div>
                            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                                {p.description}
                            </p>
                            {user ? <form action={placeOrder} className="mt-5">
                                <input type="hidden" name="product" value={p.id}/>
                                <Button className="w-full">Place order</Button>
                            </form> : <Link href="/login" className="mt-5 inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-hover">Sign in to order</Link>}
                        </div>
                    </article>)}
                </div>
            </Container>
        </Section>
        <Section id="reviews" className="border-t border-border bg-tint">
            <Container className="grid gap-8 md:grid-cols-2">
                <div>
                    <p className="text-xs font-semibold tracking-widest text-accent">FROM OUR TABLE</p>
                    <h2 className="mt-2 font-display text-3xl">What diners say</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">Share a short note about your meal.</p>
                    <div className="mt-5 space-y-3">
                        {reviews.failed ? <p className="text-sm text-muted">Reviews are temporarily unavailable.</p> : reviews.rows.length ? reviews.rows.map(r => <article key={r.id} className="rounded-md border border-border bg-surface p-4">
                            <p className="whitespace-pre-wrap break-words text-sm">
                                {r.body}
                            </p>
                            <p className="mt-2 text-xs text-muted">
                                {new Date(r.created_at).toISOString().slice(0, 10)}
                            </p>
                        </article>) : <p className="text-sm text-muted">No reviews yet.</p>}
                    </div>
                </div>
                <div className="rounded-lg border border-border bg-surface p-5 sm:p-7">
                    <h3 className="font-display text-xl font-bold">Leave a review</h3>
                    {user ? <form action={submitReview} className="mt-4 space-y-3">
                        <label htmlFor="review">Your review</label>
                        <textarea id="review" name="body" maxLength={300} required rows={4} placeholder="Tell us what you enjoyed"/>
                        <Button>Post review</Button>
                    </form> : <p className="mt-4 text-sm text-muted"><Link className="font-semibold text-primary underline" href="/login">Sign in</Link> to write a review.</p>}
                </div>
            </Container>
        </Section>
    </main>;
}
