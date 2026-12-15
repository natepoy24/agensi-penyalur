const SUPABASE_AVATARS_PREFIX =
  'https://qhuayxqevvznebdrowax.supabase.co/storage/v1/object/public/avatars/';

/**
 * Returns true for local root-relative paths and configured Supabase avatar URLs
 * so Next.js <Image> safely optimizes known assets while falling back to unoptimized
 * for unexpected external URLs.
 */
export function isOptimizableImageUrl(src?: string | null): boolean {
  if (!src) return false;
  if (src.startsWith('/') && !src.startsWith('//')) return true;
  return src.startsWith(SUPABASE_AVATARS_PREFIX);
}
