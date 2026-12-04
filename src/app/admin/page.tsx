import { redirect } from 'next/navigation';
import { Container, Section } from '@/components/layout/Section';
import { Button } from '@/components/common/Button';
import { identity } from '@/features/auth/queries';
import { listOrders } from '@/features/orders/queries';
import { updateStatus } from '@/features/orders/actions';
import { products, peso, statuses } from '@/features/orders/catalog';
export const metadata = { title: 'Kitchen orders' };
export default async function Admin({ searchParams }: {
    searchParams: Promise<{
        notice?: string | string[];
    }>;
}) {
    if ((await identity())?.role !== 'admin')
        redirect('/login?notice=denied');
    const [{ notice }, { rows, failed }] = await Promise.all([searchParams, listOrders()]);
    return <main>
        <Section>
            <Container>
                <p className="text-xs font-semibold tracking-widest text-accent">KITCHEN WORKSPACE</p>
                <h1 className="mt-2 font-display text-4xl sm:text-5xl">Orders</h1>
                <p className="mt-2 text-sm text-muted">Manage the most recent 100 orders.</p>
                {notice && <p role="status" className="mt-4 rounded-md border border-border bg-surface p-3 text-sm">
                    {notice === 'saved' ? 'Order updated.' : 'Unable to update the order.'}
                </p>}
                <div className="my-7 grid gap-3 sm:grid-cols-3">
                    {[{ label: 'Recent orders', n: rows.length }, { label: 'Pending', n: rows.filter(r => r.status === 'pending').length }, { label: 'Completed', n: rows.filter(r => r.status === 'completed').length }].map(item => <div key={item.label} className="rounded-lg border border-border bg-surface p-5">
                        <p className="text-sm text-muted">
                            {item.label}
                        </p>
                        <p className="mt-2 font-display text-4xl">
                            {item.n}
                        </p>
                    </div>)}
                </div>
                <div className="overflow-x-auto rounded-lg border border-border bg-surface">
                    <table className="w-full min-w-[650px] text-left text-sm">
                        <caption className="px-5 py-4 text-left font-semibold">Recent orders</caption>
                        <thead className="border-y border-border bg-tint text-muted">
                            <tr>
                                {['Reference', 'Meal', 'Price', 'Date', 'Status'].map(t => <th key={t} scope="col" className="px-4 py-3 font-semibold">
                                    {t}
                                </th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map(r => {
        const p = products.find(p => p.id === r.product_id);
        return <tr key={r.id} className="border-b border-border last:border-0">
                                <td className="px-4 py-3 font-mono text-xs">
                                    {r.id.slice(0, 8)}
                                </td>
                                <td className="px-4 py-3">
                                    {p?.name ?? r.product_id}
                                </td>
                                <td className="px-4 py-3">
                                    {p ? peso(p.price) : '—'}
                                </td>
                                <td className="px-4 py-3">
                                    {new Date(r.created_at).toISOString().slice(0, 10)}
                                </td>
                                <td className="px-4 py-3">
                                    <form action={updateStatus} className="flex items-center gap-2">
                                        <input type="hidden" name="id" value={r.id}/>
                                        <select name="status" defaultValue={r.status} aria-label={'Status for ' + r.id.slice(0, 8)}>
                                            {statuses.map(s => <option key={s}>
                                                {s}
                                            </option>)}
                                        </select>
                                        <Button variant="secondary">Save</Button>
                                    </form>
                                </td>
                            </tr>;
    })}
                            {!rows.length && <tr>
                                <td colSpan={5} className="px-4 py-8 text-center text-muted">
                                    {failed ? 'Orders could not be loaded.' : 'No orders yet.'}
                                </td>
                            </tr>}
                        </tbody>
                    </table>
                </div>
                <p className="mt-5 text-sm text-muted">Technical health and alerts are viewed in Prometheus, Grafana and UptimeRobot, not in this business dashboard.</p>
            </Container>
        </Section>
    </main>;
}
