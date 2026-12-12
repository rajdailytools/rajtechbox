import { ARTICLES, isArticlePublished, type Article } from './articles';
import { CATEGORIES, type ToolCategory } from './categories';
import { TOOLS, type ToolDefinition, type ToolSlug } from './tools';

export * from './siteConfig';
export * from './categories';
export * from './tools';
export * from './articles';

export function getPublishedTools(): ToolDefinition[] {
  return TOOLS.filter((tool) => tool.published);
}

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((tool) => tool.slug === slug && tool.published);
}

export function getToolsByCategory(categorySlug: string): ToolDefinition[] {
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

export function getRelatedTools(tool: ToolDefinition): ToolDefinition[] {
  return tool.relatedToolSlugs
    .map((slug: ToolSlug) => getToolBySlug(slug))
    .filter((item): item is ToolDefinition => Boolean(item));
}

export function getRelatedArticlesForTool(tool: ToolDefinition): Article[] {
  return tool.relatedArticleSlugs
    .map((slug) => ARTICLES.find((art) => art.slug === slug))
    .filter((item): item is Article => Boolean(item));
}

export function getPublishedArticles(): Article[] {
  return ARTICLES.filter(isArticlePublished);
}

export function getAllArticles(): Article[] {
  return ARTICLES;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((art) => art.slug === slug);
}

export function searchCatalog(query: string): {
  tools: ToolDefinition[];
  categories: Array<ToolCategory & { toolCount: number }>;
} {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      tools: getPublishedTools(),
      categories: getCategoriesWithCounts(),
    };
  }
  const tokens = q.split(/\s+/).filter(Boolean);
  const tools = getPublishedTools().filter((tool) => {
    const haystack = [
      tool.name,
      tool.slug.replace(/-/g, ' '),
      tool.shortDescription,
      tool.description,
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

  return { tools, categories };
}
