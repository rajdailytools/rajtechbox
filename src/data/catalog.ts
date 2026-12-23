import type { MedallionTone } from './categories';
import {
  TECH_TOOL_SPECS,
  type DeviceTypeTag,
  type ToolTypeTag,
} from './techToolSchemas';
import { TOOLS as LEGACY_DEV_TOOLS, type ToolDefinition, type ToolSlug } from './tools';

export interface UnifiedTool extends Omit<ToolDefinition, 'id' | 'slug' | 'relatedToolSlugs'> {
  id: string;
  slug: string;
  tone: MedallionTone;
  deviceTypes: DeviceTypeTag[];
  toolType: ToolTypeTag;
  formulaNote?: string;
  engineKind: 'legacy-dev' | 'tech-new';
  relatedToolSlugs: string[];
}

const LEGACY_CATEGORY_REMAP: Record<string, string[]> = {
  'json-formatter': ['text-code-tools', 'file-document-tools'],
  'json-validator': ['text-code-tools', 'file-document-tools'],
  'html-formatter': ['text-code-tools'],
  'css-formatter': ['text-code-tools'],
  'javascript-formatter': ['text-code-tools'],
  'code-minifier': ['text-code-tools'],
  'html-minifier': ['text-code-tools'],
  'css-minifier': ['text-code-tools'],
  'javascript-minifier': ['text-code-tools'],
  'base64-encoder': ['security-privacy-tools', 'text-code-tools', 'data-unit-converter-tools'],
  'base64-decoder': ['security-privacy-tools', 'text-code-tools', 'data-unit-converter-tools'],
  'url-encoder': ['text-code-tools', 'network-internet-tools', 'security-privacy-tools'],
  'url-decoder': ['text-code-tools', 'network-internet-tools', 'security-privacy-tools'],
  'uuid-generator': ['system-tools', 'security-privacy-tools'],
  'regex-tester': ['text-code-tools', 'system-tools'],
  'timestamp-converter': ['system-tools', 'data-unit-converter-tools', 'converter-tools'],
  'hash-generator': ['security-privacy-tools', 'system-tools'],
  'color-code-converter': ['image-media-tools', 'data-unit-converter-tools', 'converter-tools'],
};

const LEGACY_TONE: MedallionTone[] = ['lavender', 'bronze', 'plum', 'rose', 'gold'];

function getLegacyToolType(slug: string): ToolTypeTag {
  if (slug.includes('generator')) return 'Generator';
  if (slug.includes('converter') || slug.includes('encoder') || slug.includes('decoder')) return 'Converter';
  if (slug.includes('validator') || slug.includes('tester')) return 'Checker';
  return 'Formatter';
}

const mappedLegacyTools: UnifiedTool[] = LEGACY_DEV_TOOLS.map((tool, index) => {
  const newCats = LEGACY_CATEGORY_REMAP[tool.slug] ?? ['text-code-tools'];
  return {
    ...tool,
    id: tool.slug,
    slug: tool.slug,
    primaryCategory: newCats[0],
    categories: newCats,
    tone: LEGACY_TONE[index % LEGACY_TONE.length],
    deviceTypes: ['Laptop', 'Desktop', 'General'],
    toolType: getLegacyToolType(tool.slug),
    engineKind: 'legacy-dev',
    relatedToolSlugs: tool.relatedToolSlugs as string[],
    relatedArticleSlugs: [],
    // Keep featured focused across new + top dev tools
    featured: tool.slug === 'json-formatter' || tool.slug === 'uuid-generator' || tool.slug === 'hash-generator',
  };
});

const legacySlugSet = new Set<string>(mappedLegacyTools.map((t) => t.slug));

const mappedNewTools: UnifiedTool[] = TECH_TOOL_SPECS.filter(
  (spec) => !legacySlugSet.has(spec.slug),
).map((spec) => ({
  id: spec.slug,
  slug: spec.slug,
  name: spec.name,
  primaryCategory: spec.primaryCategory,
  categories: spec.categories,
  shortDescription: spec.shortDescription,
  description: spec.description,
  iconName: spec.iconName,
  tone: spec.tone,
  deviceTypes: spec.deviceTypes,
  toolType: spec.toolType,
  formulaNote: spec.formulaNote,
  featured: Boolean(spec.featured),
  popular: Boolean(spec.popular),
  recentlyAdded: spec.recentlyAdded !== false,
  published: true,
  lastMod: '2026-12-22',
  keywords: spec.keywords,
  howToUse: spec.description,
  steps: [
    'Enter your values using the mobile-friendly input fields below.',
    'Review the calculated result, unit equivalents, and breakdown table immediately.',
    'Use Copy Result to copy a clean summary or Reset to restore default example values.',
  ],
  inputFields: (spec.fields ?? []).map((f) => ({
    field: f.label,
    purpose: f.unit ? `Value in ${f.unit}` : 'Tool input value',
    acceptedFormat: f.type === 'select' ? 'Selectable preset' : `Number${f.unit ? ` (${f.unit})` : ''}`,
  })),
  exampleInput: spec.exampleInputText ?? 'Default values loaded in the tool above',
  exampleOutput: spec.exampleOutputText ?? 'Instant live calculation displayed above',
  features: [
    '100% browser-side calculation with zero data uploads',
    'Input validation with clear error messages',
    'One-click Copy Result, Reset, and Clear actions',
    'Mobile-friendly responsive layout',
  ],
  commonErrors: [
    {
      error: 'Invalid or empty input',
      cause: 'A required field is blank, negative where disallowed, or outside valid range.',
      fix: 'Check the highlighted validation note and enter a valid positive number.',
    },
  ],
  tips: spec.tips,
  faqs: spec.faqs,
  relatedToolSlugs: spec.relatedSlugs,
  relatedArticleSlugs: [],
  seoTitle: `${spec.name} — Free Online Tool | RajTechBox`,
  metaDescription: spec.shortDescription,
  engineKind: 'tech-new',
}));

export const UNIFIED_TOOLS: UnifiedTool[] = [...mappedNewTools, ...mappedLegacyTools];

export type { ToolSlug };
export const ALL_DEVICE_TYPES: DeviceTypeTag[] = ['Phone', 'Laptop', 'Desktop', 'Network', 'General'];
export const ALL_TOOL_TYPES: ToolTypeTag[] = ['Calculator', 'Converter', 'Estimator', 'Checker', 'Generator', 'Formatter'];
