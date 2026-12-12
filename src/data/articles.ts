export type ArticleStatus = 'draft' | 'published';

export interface ArticleSection {
  heading: string;
  body: string[];
}

export interface ArticleExample {
  title: string;
  input: string;
  output?: string;
}

export interface ArticleTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface Article {
  slug: string;
  title: string;
  category: string;
  introduction: string;
  sections: ArticleSection[];
  images?: { src: string; alt: string; caption?: string }[];
  examples?: ArticleExample[];
  tables?: ArticleTable[];
  faqs?: ArticleFaq[];
  relatedArticleSlugs: string[];
  relatedToolSlugs: string[];
  seoTitle: string;
  metaDescription: string;
  author: string;
  publishedDate: string | null;
  updatedDate: string;
  status: ArticleStatus;
}

/**
 * Initial 4 draft-ready article entries as specified.
 *
 * Publishing workflow:
 * - While `status` is 'draft', articles are excluded from sitemap.xml and marked `noindex, nofollow`.
 * - Once final approved content is added and `status` is changed to 'published' with a valid `publishedDate`,
 *   the build-time sitemap generator automatically includes the article URL in sitemap.xml.
 */
export const ARTICLES: Article[] = [
  {
    slug: 'what-are-developer-tools-complete-beginners-guide',
    title: "What Are Developer Tools? Complete Beginner's Guide",
    category: 'Developer Tools',
    introduction:
      'Draft entry prepared for the RajTechBox.online guide library. Full editorial content is awaiting author publication.',
    sections: [],
    relatedArticleSlugs: [
      'how-to-format-and-validate-json-online',
      'how-to-use-online-html-css-and-javascript-tools',
    ],
    relatedToolSlugs: ['json-formatter', 'regex-tester', 'uuid-generator'],
    seoTitle: "What Are Developer Tools? Complete Beginner's Guide | RajTechBox.online",
    metaDescription:
      'Draft guide entry covering what developer tools are and how programmers, students, and web creators use them.',
    author: 'Raj Singh Sengar',
    publishedDate: null,
    updatedDate: '2026-12-12',
    status: 'draft',
  },
  {
    slug: 'how-to-format-and-validate-json-online',
    title: 'How to Format and Validate JSON Online',
    category: 'JSON and Data Tools',
    introduction:
      'Draft entry prepared for the RajTechBox.online guide library. Full editorial content is awaiting author publication.',
    sections: [],
    relatedArticleSlugs: [
      'what-are-developer-tools-complete-beginners-guide',
      'how-to-encode-and-decode-base64-text',
    ],
    relatedToolSlugs: ['json-formatter', 'json-validator', 'code-minifier'],
    seoTitle: 'How to Format and Validate JSON Online | RajTechBox.online',
    metaDescription:
      'Draft guide entry covering JSON syntax validation, indentation formatting, and API debugging workflows.',
    author: 'Raj Singh Sengar',
    publishedDate: null,
    updatedDate: '2026-12-12',
    status: 'draft',
  },
  {
    slug: 'how-to-encode-and-decode-base64-text',
    title: 'How to Encode and Decode Base64 Text',
    category: 'Encoding and Decoding',
    introduction:
      'Draft entry prepared for the RajTechBox.online guide library. Full editorial content is awaiting author publication.',
    sections: [],
    relatedArticleSlugs: [
      'how-to-format-and-validate-json-online',
      'what-are-developer-tools-complete-beginners-guide',
    ],
    relatedToolSlugs: ['base64-encoder', 'base64-decoder', 'url-encoder'],
    seoTitle: 'How to Encode and Decode Base64 Text | RajTechBox.online',
    metaDescription:
      'Draft guide entry explaining UTF-8 Base64 encoding, decoding, and safe handling in browser workflows.',
    author: 'Raj Singh Sengar',
    publishedDate: null,
    updatedDate: '2026-12-12',
    status: 'draft',
  },
  {
    slug: 'how-to-use-online-html-css-and-javascript-tools',
    title: 'How to Use Online HTML, CSS and JavaScript Tools',
    category: 'Web Development Utilities',
    introduction:
      'Draft entry prepared for the RajTechBox.online guide library. Full editorial content is awaiting author publication.',
    sections: [],
    relatedArticleSlugs: [
      'what-are-developer-tools-complete-beginners-guide',
      'how-to-format-and-validate-json-online',
    ],
    relatedToolSlugs: [
      'html-formatter',
      'css-formatter',
      'javascript-formatter',
      'code-minifier',
    ],
    seoTitle: 'How to Use Online HTML, CSS and JavaScript Tools | RajTechBox.online',
    metaDescription:
      'Draft guide entry explaining online formatting and minification workflows for HTML, CSS, and JavaScript.',
    author: 'Raj Singh Sengar',
    publishedDate: null,
    updatedDate: '2026-12-12',
    status: 'draft',
  },
];

export function isArticlePublished(article: Article): boolean {
  return (
    article.status === 'published' &&
    Boolean(article.publishedDate) &&
    article.sections.length > 0 &&
    article.sections.some((sec) => sec.body.some((p) => p.trim().length > 0))
  );
}
