import 'server-only';
import { timingSafeEqual } from 'node:crypto';
type Mode = 'healthy' | 'slow' | 'failed';
type Counts = {
    count: number;
    seconds: number;
    errors: number;
    denied: number;
};
type State = {
    mode: Mode;
    counts: Map<string, Counts>;
    lastCpu: NodeJS.CpuUsage;
    lastTime: number;
};
const globalState = globalThis as typeof globalThis & {
    quickserveLiteMetrics?: State;
};
const state = globalState.quickserveLiteMetrics ??= { mode: 'healthy', counts: new Map(), lastCpu: process.cpuUsage(), lastTime: performance.now() };
const labels = ['order', 'review', 'login', 'admin_update', 'demo', 'health'] as const;
type Operation = typeof labels[number];
export function record(operation: Operation, status: number, start: number) {
    const v = state.counts.get(operation) ?? { count: 0, seconds: 0, errors: 0, denied: 0 };
    v.count++;
    v.seconds += Math.max(0, (performance.now() - start) / 1000);
    if (status >= 500)
        v.errors++;
    if (status === 401 || status === 403)
        v.denied++;
    state.counts.set(operation, v);
    console.info(JSON.stringify({ event: 'operation', operation, status, duration_ms: Math.round(performance.now() - start) }));
}
export function enabled() {
    return process.env.LOCAL_DEMO_ENABLED === 'true' && process.env.VERCEL !== '1';
}
export function authorized(request: Request) {
    const token = process.env.METRICS_TOKEN;
    if (!enabled() || !token || token.length < 24)
        return false;
    const a = Buffer.from(request.headers.get('authorization') ?? '');
    const b = Buffer.from('Bearer ' + token);
    return a.length === b.length && timingSafeEqual(a, b);
}
export function setMode(mode: Mode) {
    state.mode = mode;
}
export function mode() {
    return enabled() ? state.mode : 'healthy';
}
export async function orderCondition() {
    if (mode() === 'slow')
        await new Promise(r => setTimeout(r, 1500));
    return mode() !== 'failed';
}
export function exposition() {
    const now = performance.now(), cpu = process.cpuUsage(), elapsed = Math.max(1, now - state.lastTime);
    const percent = Math.max(0, 100 * ((cpu.user + cpu.system) - (state.lastCpu.user + state.lastCpu.system)) / (elapsed * 1000));
    state.lastCpu = cpu;
    state.lastTime = now;
    const lines: string[] = [];
    const families = [['quickserve_operations_total', 'counter', 'Completed instrumented operations', 'count'], ['quickserve_operation_duration_seconds_sum', 'counter', 'Total instrumented operation duration in seconds', 'seconds'], ['quickserve_operation_errors_total', 'counter', 'Operations with server failure outcomes', 'errors'], ['quickserve_operation_denied_total', 'counter', 'Denied or failed authentication operations', 'denied']] as const;
    for (const [name, type, help, key] of families) {
        lines.push(`# HELP ${name} ${help}`, `# TYPE ${name} ${type}`);
        for (const op of labels) {
            lines.push(`${name}{operation="${op}"} ${state.counts.get(op)?.[key] ?? 0}`);
        }
    }
    lines.push('# HELP quickserve_process_cpu_percent Process CPU percent relative to one core; can exceed 100 on multicore', '# TYPE quickserve_process_cpu_percent gauge', `quickserve_process_cpu_percent ${percent.toFixed(3)}`, '# HELP quickserve_process_resident_memory_bytes Node process RSS bytes', '# TYPE quickserve_process_resident_memory_bytes gauge', `quickserve_process_resident_memory_bytes ${process.memoryUsage().rss}`);
    return lines.join('\n') + '\n';
}
