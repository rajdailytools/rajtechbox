import { UNIFIED_TOOLS, type UnifiedTool } from './catalog';
import { CATEGORIES, type ToolCategory } from './categories';
import { TECH_GUIDES, type TechGuide } from './guides';

export * from './siteConfig';
export * from './categories';
export * from './catalog';
export * from './guides';
export * from './networkSites';
export type { ToolDefinition, ToolSlug } from './tools';

export function getPublishedTools(): UnifiedTool[] {
  return UNIFIED_TOOLS.filter((tool) => tool.published);
}

export function getToolBySlug(slug: string): UnifiedTool | undefined {
  return UNIFIED_TOOLS.find((tool) => tool.slug === slug && tool.published);
}

export function getToolsByCategory(categorySlug: string): UnifiedTool[] {
  return getPublishedTools().filter((tool) => tool.categories.includes(categorySlug));
}

export function getCategoryBySlug(slug: string): ToolCategory | undefined {
  return CATEGORIES.find((cat) => cat.slug === slug && cat.published);
}

export function getCategoriesWithCounts(): Array<ToolCategory & { toolCount: number }> {
  return CATEGORIES.filter((cat) => cat.published).map((cat) => ({
    ...cat,
    toolCount: getToolsByCategory(cat.slug).length,
  }));
}

export function getRelatedTools(tool: UnifiedTool): UnifiedTool[] {
  const found = tool.relatedToolSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((item): item is UnifiedTool => Boolean(item && item.slug !== tool.slug));

  if (found.length >= 4) return found.slice(0, 6);

  // Fill with same-category tools if needed (only real published tools)
  const fallback = getToolsByCategory(tool.primaryCategory).filter(
    (item) => item.slug !== tool.slug && !found.some((f) => f.slug === item.slug),
  );
  return [...found, ...fallback].slice(0, 6);
}

export function getToolsBySlugs(slugs: string[]): UnifiedTool[] {
  return slugs
    .map((s) => getToolBySlug(s))
    .filter((item): item is UnifiedTool => Boolean(item));
}

export function searchCatalog(query: string): {
  tools: UnifiedTool[];
  categories: Array<ToolCategory & { toolCount: number }>;
  guides: TechGuide[];
} {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      tools: getPublishedTools(),
      categories: getCategoriesWithCounts(),
      guides: TECH_GUIDES,
    };
  }
  const tokens = q.split(/\s+/).filter(Boolean);
  const tools = getPublishedTools().filter((tool) => {
    const haystack = [
      tool.name,
      tool.slug.replace(/-/g, ' '),
      tool.shortDescription,
      tool.description,
      tool.toolType,
      ...tool.deviceTypes,
      ...tool.keywords,
      ...tool.categories.map((c) => c.replace(/-/g, ' ')),
    ]
      .join(' ')
      .toLowerCase();
    return tokens.every((t) => haystack.includes(t));
  });

  const categories = getCategoriesWithCounts().filter((cat) => {
    const haystack = `${cat.name} ${cat.shortName} ${cat.description}`.toLowerCase();
    return tokens.every((t) => haystack.includes(t));
  });

  const guides = TECH_GUIDES.filter((g) => {
    const haystack = `${g.title} ${g.category} ${g.summary} ${g.introduction}`.toLowerCase();
    return tokens.every((t) => haystack.includes(t));
  });

  return { tools, categories, guides };
}
