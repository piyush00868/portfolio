import { ContributionGraph } from './github/ContributionGraph';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading, sectionBodyClass } from '@/components/ui/SectionHeading';
import { profile } from '@/data/profile';
import { CONTRIBUTIONS_PAGE_REVALIDATE, fetchContributions } from '@/lib/github';
import type { ContributionsResponse } from '@/types/github';

async function loadContributions(): Promise<ContributionsResponse | null> {
  try {
    return await fetchContributions(profile.githubUsername, {
      revalidate: CONTRIBUTIONS_PAGE_REVALIDATE,
    });
  } catch (err) {
    console.error('GitHub contributions unavailable', err);
    return null;
  }
}

/**
 * Contribution heatmap. The server renders the latest copy it has so the
 * graph paints instantly; the client then refreshes it with live data.
 */
export async function GitHubActivity() {
  const initialData = await loadContributions();

  return (
    <section id="github">
      <SectionHeading title="GitHub Activity" />
      <Reveal className={sectionBodyClass}>
        <ContributionGraph initialData={initialData} username={profile.githubUsername} />
      </Reveal>
    </section>
  );
}
