import 'server-only';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { supabaseEnv } from './env';
export async function serverClient() {
    const { url, key } = supabaseEnv();
    const jar = await cookies();
    return createServerClient(url, key, { cookies: { getAll: () => jar.getAll(), setAll(values) {
                try {
                    for (const { name, value, options } of values)
                        jar.set(name, value, options);
                }
                catch { /* Server Components cannot write cookies; Proxy refreshes. */ }
            } } });
}
