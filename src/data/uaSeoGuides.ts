export * from './uaSeoGuidesTypes';
import { UA_SEO_GUIDES_PART1 } from './uaSeoGuidesPart1';
import { UA_SEO_GUIDES_PART2 } from './uaSeoGuidesPart2';
import type { UaSeoGuide } from './uaSeoGuidesTypes';

export const UA_SEO_GUIDES: UaSeoGuide[] = [...UA_SEO_GUIDES_PART1, ...UA_SEO_GUIDES_PART2];

export function getUaSeoGuideBySlug(slug: string): UaSeoGuide | undefined {
  return UA_SEO_GUIDES.find((g) => g.slug === slug);
}
