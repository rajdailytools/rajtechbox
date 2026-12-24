import type { CategoryIconName, MedallionTone } from './categories';

export type GuideCategory =
  | 'Fundamentals'
  | 'Hardware'
  | 'Operating Systems'
  | 'Networking & Security'
  | 'Web & Programming'
  | 'Productivity & Fixes';

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface TechGuide {
  slug: string;
  title: string;
  category: GuideCategory;
  iconName: CategoryIconName;
  tone: MedallionTone;
  seoTitle: string;
  metaDescription: string;
  summary: string;
  introduction: string;
  keyTakeaways: string[];
  sections: GuideSection[];
  faqs: GuideFaq[];
  relatedToolSlugs: string[];
  relatedGuideSlugs: string[];
  updatedDate: string;
}

export const GUIDE_CATEGORIES: Array<'All' | GuideCategory> = [
  'All',
  'Fundamentals',
  'Hardware',
  'Operating Systems',
  'Networking & Security',
  'Web & Programming',
  'Productivity & Fixes',
];
