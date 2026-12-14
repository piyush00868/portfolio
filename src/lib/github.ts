import 'server-only';
import type { ContributionsResponse } from '@/types/github';

const API_BASE = 'https://github-contributions-api.jogruber.de/v4';

/** How long the browser-facing API response is cached at the CDN (seconds). */
export const CONTRIBUTIONS_CDN_MAX_AGE = 300;

/** How often the page's baked-in copy of the graph is refreshed (seconds). */
export const CONTRIBUTIONS_PAGE_REVALIDATE = 600;

/**
 * Fetch the last year of public contributions for a GitHub user. Throws on failure.
 *
 * - `revalidate` (seconds): cache in Next's data cache, for the static page.
 * - omitted: always fetch live from upstream, for the API route.
 */
export async function fetchContributions(
  username: string,
  { revalidate }: { revalidate?: number } = {},
): Promise<ContributionsResponse> {
  const res = await fetch(`${API_BASE}/${encodeURIComponent(username)}?y=last`, {
    ...(revalidate ? { next: { revalidate } } : { cache: 'no-store' as const }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Contributions API responded ${res.status}`);
  const data = (await res.json()) as ContributionsResponse;
  if (!Array.isArray(data.contributions)) throw new Error('Unexpected contributions payload');
  return data;
}
