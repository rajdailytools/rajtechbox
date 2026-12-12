export type CategoryIconName =
  | 'Code2'
  | 'Terminal'
  | 'FileCode'
  | 'Paintbrush'
  | 'Braces'
  | 'Database'
  | 'Type'
  | 'Binary'
  | 'Link2'
  | 'ShieldCheck'
  | 'Regex'
  | 'Palette'
  | 'Globe'
  | 'Clock'
  | 'ArrowLeftRight';

export interface ToolCategory {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  iconName: CategoryIconName;
  accentColor: 'blue' | 'cyan' | 'violet';
  published: boolean;
  lastMod: string;
  seoTitle: string;
  metaDescription: string;
}

export const CATEGORIES: ToolCategory[] = [
  {
    slug: 'developer-tools',
    name: 'Developer Tools',
    shortName: 'Developer',
    description: 'Essential browser utilities for inspecting, formatting, testing, and debugging modern software workflows.',
    iconName: 'Code2',
    accentColor: 'blue',
    published: true,
    lastMod: '2026-12-12',
    seoTitle: 'Online Developer Tools — Free Browser Utilities | RajTechBox.online',
    metaDescription: 'Use free online developer tools including JSON formatters, validators, UUID generators, regex testers, and code utilities locally in your browser.',
  },
  {
    slug: 'programming-tools',
    name: 'Programming Tools',
    shortName: 'Programming',
    description: 'Format, clean, compress, and inspect source code across JavaScript, HTML, CSS, and structured data formats.',
    iconName: 'Terminal',
    accentColor: 'violet',
    published: true,
    lastMod: '2026-12-12',
    seoTitle: 'Online Programming Tools & Code Utilities | RajTechBox.online',
    metaDescription: 'Free online programming utilities to format, minify, and debug HTML, CSS, JavaScript, JSON, and regular expressions directly in your browser.',
  },
  {
    slug: 'html-tools',
    name: 'HTML Tools',
    shortName: 'HTML',
    description: 'Beautify indented markup and minify production HTML templates while preserving tag structure and content.',
    iconName: 'FileCode',
    accentColor: 'blue',
    published: true,
    lastMod: '2026-12-12',
    seoTitle: 'Free Online HTML Tools — Formatter & Minifier | RajTechBox.online',
    metaDescription: 'Format, indent, and minify HTML code online with fast browser-side HTML utilities on RajTechBox.online.',
  },
  {
    slug: 'css-tools',
    name: 'CSS Tools',
    shortName: 'CSS',
    description: 'Clean up stylesheets with consistent indentation or compress CSS bundles to reduce transfer size.',
    iconName: 'Paintbrush',
    accentColor: 'cyan',
    published: true,
    lastMod: '2026-12-12',
    seoTitle: 'Free Online CSS Tools — Formatter & Minifier | RajTechBox.online',
    metaDescription: 'Beautify and minify CSS stylesheets instantly in your browser. Clean, valid CSS utilities for frontend developers.',
  },
  {
    slug: 'javascript-tools',
    name: 'JavaScript Tools',
    shortName: 'JavaScript',
    description: 'Format unreadable scripts into clean code and strip redundant whitespace and comments for faster delivery.',
    iconName: 'Braces',
    accentColor: 'violet',
    published: true,
    lastMod: '2026-12-12',
    seoTitle: 'Free Online JavaScript Tools — Formatter & Minifier | RajTechBox.online',
    metaDescription: 'Format and minify JavaScript code safely in your browser with zero uploads on RajTechBox.online.',
  },
  {
    slug: 'json-and-data-tools',
    name: 'JSON and Data Tools',
    shortName: 'JSON & Data',
    description: 'Pretty-print API responses, validate strict JSON syntax with error details, and minify payloads cleanly.',
    iconName: 'Database',
    accentColor: 'blue',
    published: true,
    lastMod: '2026-12-12',
    seoTitle: 'JSON and Data Tools Online — Formatter & Validator | RajTechBox.online',
    metaDescription: 'Format, validate, and compress JSON payloads online with instant syntax diagnostics and private browser-side execution.',
  },
  {
    slug: 'text-utilities',
    name: 'Text Utilities',
    shortName: 'Text',
    description: 'Transform, encode, match patterns, and process plain text and UTF-8 strings reliably in your browser.',
    iconName: 'Type',
    accentColor: 'cyan',
    published: true,
    lastMod: '2026-12-12',
    seoTitle: 'Online Text Utilities for Developers & Creators | RajTechBox.online',
    metaDescription: 'Process, encode, decode, and match text patterns with fast client-side text utilities on RajTechBox.online.',
  },
  {
    slug: 'encoding-and-decoding',
    name: 'Encoding and Decoding',
    shortName: 'Encoding',
    description: 'Convert UTF-8 text and URLs accurately between Base64, percent-encoded strings, and readable plain text.',
    iconName: 'Binary',
    accentColor: 'blue',
    published: true,
    lastMod: '2026-12-12',
    seoTitle: 'Encoding and Decoding Tools — Base64 & URL | RajTechBox.online',
    metaDescription: 'Encode and decode Base64 UTF-8 strings and URL components accurately in your browser with zero server uploads.',
  },
  {
    slug: 'url-utilities',
    name: 'URL Utilities',
    shortName: 'URL',
    description: 'Percent-encode query parameters, decode complex web addresses, and inspect parsed URL components.',
    iconName: 'Link2',
    accentColor: 'cyan',
    published: true,
    lastMod: '2026-12-12',
    seoTitle: 'Online URL Utilities — URL Encoder & Decoder | RajTechBox.online',
    metaDescription: 'Encode and decode URLs and query string parameters safely using standard browser URL encoding tools.',
  },
  {
    slug: 'security-and-hash-tools',
    name: 'Security and Hash Tools',
    shortName: 'Security',
    description: 'Generate cryptographic SHA digests via Web Crypto API and create secure random v4 UUID identifiers.',
    iconName: 'ShieldCheck',
    accentColor: 'violet',
    published: true,
    lastMod: '2026-12-12',
    seoTitle: 'Security and Hash Tools — SHA Generator & UUID | RajTechBox.online',
    metaDescription: 'Generate SHA-256, SHA-512, SHA-384, SHA-1 hashes and secure random UUID v4 values locally using Web Crypto APIs.',
  },
  {
    slug: 'regex-tools',
    name: 'Regex Tools',
    shortName: 'Regex',
    description: 'Write, debug, and test JavaScript regular expressions with real-time highlighting and group extraction.',
    iconName: 'Regex',
    accentColor: 'violet',
    published: true,
    lastMod: '2026-12-12',
    seoTitle: 'Online Regex Tools — Regular Expression Tester | RajTechBox.online',
    metaDescription: 'Test and debug regular expressions with live match highlights, flag toggles, capture groups, and clear syntax error explanations.',
  },
  {
    slug: 'color-and-design-tools',
    name: 'Color and Design Tools',
    shortName: 'Color & Design',
    description: 'Convert and validate HEX, RGB, and HSL color values with live previews and contrast calculations.',
    iconName: 'Palette',
    accentColor: 'cyan',
    published: true,
    lastMod: '2026-12-12',
    seoTitle: 'Color and Design Tools — HEX, RGB, HSL Converter | RajTechBox.online',
    metaDescription: 'Convert color codes between HEX, RGB, and HSL with live color previews and WCAG contrast ratio checks.',
  },
  {
    slug: 'web-development-utilities',
    name: 'Web Development Utilities',
    shortName: 'Web Dev',
    description: 'Frontend and web engineering utilities for markup, stylesheets, scripts, colors, and URL encoding.',
    iconName: 'Globe',
    accentColor: 'blue',
    published: true,
    lastMod: '2026-12-12',
    seoTitle: 'Web Development Utilities Online | RajTechBox.online',
    metaDescription: 'Speed up frontend development with free browser-based HTML, CSS, JavaScript, URL, and color utilities.',
  },
  {
    slug: 'date-and-time-utilities',
    name: 'Date and Time Utilities',
    shortName: 'Date & Time',
    description: 'Translate Unix epoch timestamps in seconds or milliseconds into human-readable dates across timezones.',
    iconName: 'Clock',
    accentColor: 'cyan',
    published: true,
    lastMod: '2026-12-12',
    seoTitle: 'Date and Time Utilities — Unix Timestamp Converter | RajTechBox.online',
    metaDescription: 'Convert Unix timestamps between seconds, milliseconds, ISO 8601, UTC, and global timezones instantly in your browser.',
  },
  {
    slug: 'number-and-conversion-tools',
    name: 'Number and Conversion Tools',
    shortName: 'Conversions',
    description: 'Convert numerical representations including Unix epoch time values, color channel models, and encoded data.',
    iconName: 'ArrowLeftRight',
    accentColor: 'blue',
    published: true,
    lastMod: '2026-12-12',
    seoTitle: 'Number and Conversion Tools Online | RajTechBox.online',
    metaDescription: 'Accurate browser-based conversion utilities for Unix timestamps, HEX/RGB/HSL color values, and Base64 data encoding.',
  },
];
