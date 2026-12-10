import { createClient } from '@supabase/supabase-js';

/**
 * Anonymous, cookie-free Supabase client for public read-only pages and sitemaps.
 * Using this avoids calling Next.js `cookies()`, preserving static/ISR caching and bfcache.
 */
export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        persistSession: false,
      },
    }
  );
}
