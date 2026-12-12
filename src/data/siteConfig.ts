export const SITE_CONFIG = {
  name: 'RajTechBox.online',
  shortName: 'RajTechBox',
  brandPrefix: 'Raj',
  brandAccent: 'TechBox',
  url: 'https://rajtechbox.online',
  tagline: 'Build Smarter. Test Faster. Explore Technology.',
  heroHeadlineMain: 'Powerful Online Tech Tools',
  heroHeadlineAccent: 'for Everyone',
  heroDescription:
    'Explore useful developer tools, programming utilities and technology resources to work smarter and solve everyday digital tasks.',
  heroImage: '/src/assets/images/rajtechbox_hero_workstation_1797086664806.jpg',
  heroImageAlt:
    'Modern developer workstation with structured programming code and software utility interfaces in electric blue and cyan lighting',
  founder: 'Raj Singh Sengar',
  parentBrand: 'RajToolBox Network',
  contactEmail: 'rajtoolboxofficial@gmail.com',
  lastUpdated: '2026-12-12',
} as const;

export interface NetworkWebsite {
  name: string;
  url: string;
  description: string;
  badge: string;
  isCurrent?: boolean;
}

// Verified RajToolBox Network websites only (from project prompt and RajToolBox reference).
export const NETWORK_WEBSITES: NetworkWebsite[] = [
  {
    name: 'RajTechBox.online',
    url: 'https://rajtechbox.online/',
    description:
      'Dedicated technology and developer utilities hub featuring code formatters, minifiers, encoding tools, security hashes, and web development helpers.',
    badge: 'Current Platform',
    isCurrent: true,
  },
  {
    name: 'RajToolBox.com',
    url: 'https://rajtoolbox.com/',
    description:
      'Parent multi-category browser utilities platform offering everyday file, PDF, image, text, converter, and productivity tools running locally in your browser.',
    badge: 'Parent Network Hub',
  },
];

export interface PublicPageRoute {
  path: string;
  title: string;
  lastMod: string;
  changeFreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

export const STATIC_PUBLIC_ROUTES: PublicPageRoute[] = [
  { path: '/', title: 'Home', lastMod: '2026-12-12', changeFreq: 'daily', priority: '1.0' },
  { path: '/tools', title: 'All Tools', lastMod: '2026-12-12', changeFreq: 'weekly', priority: '0.9' },
  { path: '/categories', title: 'Categories', lastMod: '2026-12-12', changeFreq: 'weekly', priority: '0.8' },
  { path: '/articles', title: 'Articles', lastMod: '2026-12-12', changeFreq: 'weekly', priority: '0.7' },
  { path: '/about', title: 'About Us', lastMod: '2026-12-12', changeFreq: 'monthly', priority: '0.6' },
  { path: '/contact', title: 'Contact Us', lastMod: '2026-12-12', changeFreq: 'monthly', priority: '0.6' },
  { path: '/privacy-policy', title: 'Privacy Policy', lastMod: '2026-12-12', changeFreq: 'monthly', priority: '0.4' },
  { path: '/terms-and-conditions', title: 'Terms and Conditions', lastMod: '2026-12-12', changeFreq: 'monthly', priority: '0.4' },
  { path: '/disclaimer', title: 'Disclaimer', lastMod: '2026-12-12', changeFreq: 'monthly', priority: '0.4' },
];

export interface NavItem {
  label: string;
  to: string;
  primaryNav?: boolean;
}

export const MAIN_NAVIGATION: NavItem[] = [
  { label: 'Home', to: '/', primaryNav: true },
  { label: 'All Tools', to: '/tools', primaryNav: true },
  { label: 'Developer Tools', to: '/category/developer-tools', primaryNav: true },
  { label: 'Programming Tools', to: '/category/programming-tools', primaryNav: true },
  { label: 'Web Tools', to: '/category/web-development-utilities', primaryNav: true },
  { label: 'Text Tools', to: '/category/text-utilities' },
  { label: 'Data Tools', to: '/category/json-and-data-tools' },
  { label: 'Security Tools', to: '/category/security-and-hash-tools' },
  { label: 'Articles', to: '/articles', primaryNav: true },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export const HOMEPAGE_FAQS = [
  {
    question: 'Are all tools on RajTechBox.online really free to use?',
    answer:
      'Yes. Every developer tool, formatter, minifier, encoder, and converter on RajTechBox.online is free to use directly in your browser without mandatory sign-ups or hidden limits.',
  },
  {
    question: 'Is my code or data sent to an external server?',
    answer:
      'No. All 18 initial tools on RajTechBox.online execute locally inside your browser using native JavaScript and Web Crypto APIs. Your JSON payloads, source code, URLs, and strings never leave your device.',
  },
  {
    question: 'Do the formatters and minifiers preserve valid syntax?',
    answer:
      'Yes. JSON tools parse and validate strict JSON syntax, HTML/CSS/JavaScript formatters use reliable formatting rules, and minifiers strip redundant whitespace and comments while preserving string literals and core syntax.',
  },
  {
    question: 'Can I use RajTechBox.online on mobile devices and tablets?',
    answer:
      'Yes. Every page and interactive workspace is responsive and touch-friendly, with light and dark modes designed for comfortable reading and editing across phones, tablets, and desktop monitors.',
  },
  {
    question: 'Who built RajTechBox.online?',
    answer:
      'RajTechBox.online was founded by Raj Singh Sengar as part of the RajToolBox Network, focused on clean, dependable browser utilities for developers, students, and everyday technology users.',
  },
];
