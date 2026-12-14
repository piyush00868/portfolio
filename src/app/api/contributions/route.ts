import { NextResponse } from 'next/server';
import { profile } from '@/data/profile';
import { CONTRIBUTIONS_CDN_MAX_AGE, fetchContributions } from '@/lib/github';

/**
 * GET /api/contributions
 * Proxies the GitHub contributions JSON unchanged, or 502
 * { error: 'unavailable' } if the upstream fails. Cached at the CDN for a few
 * minutes with only a short stale window, so the graph stays current.
 */
/** Always run on request; caching is handled by the Cache-Control header above. */
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const data = await fetchContributions(profile.githubUsername);
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': `s-maxage=${CONTRIBUTIONS_CDN_MAX_AGE}, stale-while-revalidate=60`,
      },
    });
  } catch (err) {
    console.error('GET /api/contributions failed', err);
    return NextResponse.json({ error: 'unavailable' }, { status: 502 });
  }
}
