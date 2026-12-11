// src/app/lib/indexnow.ts

const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const DEFAULT_INDEXNOW_KEY = 'e2e0ae036a8f7d7fe3080d60c30f703b';

/**
 * Memberi tahu mesin pencari pendukung IndexNow secara non-blocking
 * saat artikel baru diterbitkan atau diperbarui dari Admin.
 */
export async function notifyIndexNow(paths: string[]): Promise<void> {
  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'https://penyalurkerja.com').replace(/\/$/, '');
  const key = process.env.INDEXNOW_KEY || DEFAULT_INDEXNOW_KEY;

  const urlList = Array.from(
    new Set(
      paths
        .filter(Boolean)
        .map((p) => (p.startsWith('http') ? p : `${baseUrl}${p.startsWith('/') ? p : `/${p}`}`))
    )
  );

  if (urlList.length === 0) return;

  try {
    const res = await fetch(INDEXNOW_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: new URL(baseUrl).host,
        key,
        keyLocation: `${baseUrl}/${key}.txt`,
        urlList,
      }),
      signal: AbortSignal.timeout(4000),
    });

    if (!res.ok) {
      console.warn(`[IndexNow] Ping returned HTTP ${res.status}`);
    }
  } catch (err) {
    console.warn('[IndexNow] Ping skipped/failed:', err instanceof Error ? err.message : err);
  }
}
