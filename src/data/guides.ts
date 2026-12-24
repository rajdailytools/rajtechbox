import { TECH_GUIDES_PART_1 } from './guides-part1';
import { TECH_GUIDES_PART_2 } from './guides-part2';
import type { GuideCategory, TechGuide } from './guides-types';

export * from './guides-types';

export const TECH_GUIDES: TechGuide[] = [...TECH_GUIDES_PART_1, ...TECH_GUIDES_PART_2];

export function getAllGuides(): TechGuide[] {
  return TECH_GUIDES;
}

export function getGuideBySlug(slug: string): TechGuide | undefined {
  const normalized = slug.trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  return TECH_GUIDES.find((g) => g.slug === normalized);
}

export function getGuidesByCategory(category: GuideCategory): TechGuide[] {
  return TECH_GUIDES.filter((g) => g.category === category);
}

export function getRelatedGuides(guide: TechGuide): TechGuide[] {
  const direct = guide.relatedGuideSlugs
    .map((slug) => getGuideBySlug(slug))
    .filter((item): item is TechGuide => Boolean(item && item.slug !== guide.slug));

  if (direct.length >= 3) return direct.slice(0, 4);

  const fallback = TECH_GUIDES.filter(
    (g) =>
      g.slug !== guide.slug &&
      g.category === guide.category &&
      !direct.some((d) => d.slug === g.slug),
  );
  return [...direct, ...fallback].slice(0, 4);
}

/**
 * Estimates reading time honestly from the actual guide word count (~200 wpm).
 */
export function getGuideReadingMinutes(guide: TechGuide): number {
  const parts: string[] = [guide.title, guide.summary, guide.introduction, ...guide.keyTakeaways];
  for (const s of guide.sections) {
    parts.push(s.heading, ...s.paragraphs, ...(s.bullets ?? []));
    if (s.table) {
      parts.push(...s.table.headers, ...s.table.rows.flat());
    }
  }
  for (const f of guide.faqs) {
    parts.push(f.question, f.answer);
  }
  const words = parts.join(' ').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 200));
}
