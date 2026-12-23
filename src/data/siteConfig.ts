export const SITE_CONFIG = {
  name: 'RajTechBox.online',
  shortName: 'RajTechBox',
  brandPrefix: 'Raj',
  brandMiddle: 'Tech',
  brandSuffix: 'Box',
  brandAccent: 'TechBox',
  subtitle: 'ALL-IN-ONE TECHNOLOGY TOOLS PLATFORM',
  url: 'https://rajtechbox.online',
  tagline: 'Smart Tech Tools for Everyday Digital Needs.',
  heroBadge: 'ALL-IN-ONE',
  heroHeadlineMain: 'Smart Tech Tools',
  heroHeadlineAccent: 'Platform',
  heroDescription:
    'Online calculators, device tools, converters, file utilities and useful tech tools for phone, laptop and everyday digital needs.',
  founder: 'Raj Singh Sengar',
  parentBrand: 'RajToolBox Network',
  contactEmail: 'rajtoolboxofficial@gmail.com',
  lastUpdated: '2026-12-22',
} as const;

export interface NetworkWebsite {
  name: string;
  url: string;
  description: string;
  badge: string;
  isCurrent?: boolean;
}

export const NETWORK_WEBSITES: NetworkWebsite[] = [
  {
    name: 'RajTechBox.online',
    url: 'https://rajtechbox.online/',
    description:
      'Dedicated technology tools platform featuring phone, laptop, calculator, converter, storage, network, battery, and code utilities running directly in your browser.',
    badge: 'Current Platform',
    isCurrent: true,
  },
  {
    name: 'RajToolBox.com',
    url: 'https://rajtoolbox.com/',
    description:
      'Parent multi-category browser utilities hub offering everyday digital tools, file utilities, and productivity helpers.',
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
  { path: '/', title: 'Home', lastMod: '2026-12-22', changeFreq: 'daily', priority: '1.0' },
  { path: '/tools', title: 'All Tech Tools', lastMod: '2026-12-22', changeFreq: 'daily', priority: '0.9' },
  { path: '/categories', title: 'Categories', lastMod: '2026-12-22', changeFreq: 'weekly', priority: '0.9' },
  { path: '/countries', title: 'Countries', lastMod: '2026-12-22', changeFreq: 'weekly', priority: '0.8' },
  { path: '/about', title: 'About Us', lastMod: '2026-12-22', changeFreq: 'monthly', priority: '0.6' },
  { path: '/contact', title: 'Contact Us', lastMod: '2026-12-22', changeFreq: 'monthly', priority: '0.6' },
  { path: '/privacy-policy', title: 'Privacy Policy', lastMod: '2026-12-22', changeFreq: 'monthly', priority: '0.4' },
  { path: '/terms-and-conditions', title: 'Terms and Conditions', lastMod: '2026-12-22', changeFreq: 'monthly', priority: '0.4' },
  { path: '/disclaimer', title: 'Disclaimer', lastMod: '2026-12-22', changeFreq: 'monthly', priority: '0.4' },
];

export interface QuickCategoryShortcut {
  label: string;
  to: string;
  iconName: string;
  tone: 'lavender' | 'bronze' | 'rose' | 'plum' | 'gold';
}

export const TOP_CATEGORY_SHORTCUTS: QuickCategoryShortcut[] = [
  { label: 'Tech Tools', to: '/tools', iconName: 'Cpu', tone: 'lavender' },
  { label: 'Phone Tools', to: '/category/phone-tools', iconName: 'Smartphone', tone: 'lavender' },
  { label: 'Laptop Tools', to: '/category/laptop-tools', iconName: 'Laptop', tone: 'plum' },
  { label: 'Calculator Tools', to: '/category/calculator-tools', iconName: 'Calculator', tone: 'bronze' },
  { label: 'Converter Tools', to: '/category/converter-tools', iconName: 'ArrowLeftRight', tone: 'lavender' },
  { label: 'Storage Tools', to: '/category/storage-tools', iconName: 'HardDrive', tone: 'bronze' },
  { label: 'Network Tools', to: '/category/network-internet-tools', iconName: 'Wifi', tone: 'plum' },
  { label: 'Battery Tools', to: '/category/battery-tools', iconName: 'BatteryCharging', tone: 'gold' },
  { label: 'System Tools', to: '/category/system-tools', iconName: 'Settings2', tone: 'lavender' },
  { label: 'Utility Tools', to: '/category/text-code-tools', iconName: 'Wrench', tone: 'rose' },
];

export interface NavItem {
  label: string;
  to: string;
}

export const DRAWER_NAVIGATION: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'All Tech Tools', to: '/tools' },
  { label: 'All Categories', to: '/categories' },
  { label: 'Browse by Country', to: '/countries' },
  { label: 'Saved Tools', to: '/saved' },
  { label: 'Phone Tools', to: '/category/phone-tools' },
  { label: 'Laptop Tools', to: '/category/laptop-tools' },
  { label: 'Calculator Tools', to: '/category/calculator-tools' },
  { label: 'Converter Tools', to: '/category/converter-tools' },
  { label: 'Network & Internet Tools', to: '/category/network-internet-tools' },
  { label: 'Battery Tools', to: '/category/battery-tools' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export const HOMEPAGE_FAQS = [
  {
    question: 'Are all tools on RajTechBox free to use?',
    answer:
      'Yes. Every calculator, converter, device utility, network tool, battery estimator, and code utility on RajTechBox.online is completely free with no account required.',
  },
  {
    question: 'Do my inputs or files get uploaded to any server?',
    answer:
      'No. All calculators, converters, QR generators, password generators, subnet tools, and code formatters run directly in your browser memory without uploading personal data.',
  },
  {
    question: 'How accurate are the storage, battery, and download calculators?',
    answer:
      'Every calculator uses standard transparent engineering formulas—such as decimal SI (1000) vs binary IEC (1024) storage conversions, Wh = (mAh × V) / 1000, and real bitrate transfer math—with visible formulas explained on each tool page.',
  },
  {
    question: 'Does the IP Address Information tool show live GeoIP data?',
    answer:
      'No. Because RajTechBox runs strictly in the browser without external paid GeoIP APIs, the IP Address Information Tool validates and inspects IPv4/IPv6 addresses offline—reporting address class, private/public RFC scope, binary, hex, and decimal forms.',
  },
  {
    question: 'How do Country pages and Remember My Country work?',
    answer:
      'Selecting a country lets you browse tools with familiar currency symbols (like INR, USD, GBP, EUR, AED, SGD, JPY) and preferred temperature units. Choosing Remember My Country stores your preference locally in your browser without automatic location redirects.',
  },
  {
    question: 'Can I save my favourite tools for quick access?',
    answer:
      'Yes. Click the heart icon on any tool card or detail page to save it to your local Saved Tools list, accessible anytime from the top header or bottom navigation bar.',
  },
];
