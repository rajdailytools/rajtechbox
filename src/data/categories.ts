export type MedallionTone = 'lavender' | 'bronze' | 'rose' | 'plum' | 'gold';

export type CategoryIconName =
  | 'Smartphone'
  | 'Laptop'
  | 'Calculator'
  | 'ArrowLeftRight'
  | 'HardDrive'
  | 'Wifi'
  | 'BatteryCharging'
  | 'Sliders'
  | 'FileArchive'
  | 'Image'
  | 'ShieldCheck'
  | 'Settings2'
  | 'Code2'
  | 'Scale'
  | 'Cpu'
  | 'Terminal'
  | 'FileCode'
  | 'Paintbrush'
  | 'Braces'
  | 'Database'
  | 'Type'
  | 'Binary'
  | 'Link2'
  | 'Regex'
  | 'Palette'
  | 'Globe'
  | 'Clock'
  | 'Wrench'
  | 'Zap'
  | 'Gauge'
  | 'Monitor'
  | 'QrCode'
  | 'KeyRound'
  | 'FileText'
  | 'Music'
  | 'Video'
  | 'Download'
  | 'Upload'
  | 'Network'
  | 'Thermometer'
  | 'Percent'
  | 'Plug'
  | 'Layers';

export interface ToolCategory {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  iconName: CategoryIconName;
  tone: MedallionTone;
  accentColor: 'lavender' | 'bronze' | 'rose';
  published: boolean;
  lastMod: string;
  seoTitle: string;
  metaDescription: string;
}

export const CATEGORIES: ToolCategory[] = [
  {
    slug: 'phone-tools',
    name: 'Phone Tools',
    shortName: 'Phone',
    description: 'Check resolution, screen size, PPI, mobile data usage, phone storage, charging time, and battery backup.',
    iconName: 'Smartphone',
    tone: 'lavender',
    accentColor: 'lavender',
    published: true,
    lastMod: '2026-12-22',
    seoTitle: 'Phone Tools — Screen, PPI, Battery & Data Calculators | RajTechBox',
    metaDescription: 'Free browser-based phone tools: resolution checker, screen size, PPI calculator, mobile data usage, phone storage, and charging time estimators.',
  },
  {
    slug: 'laptop-tools',
    name: 'Laptop Tools',
    shortName: 'Laptop',
    description: 'Estimate laptop battery runtime, screen size, power usage, RAM usage, storage capacity, and download times.',
    iconName: 'Laptop',
    tone: 'bronze',
    accentColor: 'bronze',
    published: true,
    lastMod: '2026-12-22',
    seoTitle: 'Laptop Tools — Battery, Power, Screen & RAM Calculators | RajTechBox',
    metaDescription: 'Practical laptop utilities including battery backup estimator, screen size, power consumption, RAM usage, storage, and display resolution checker.',
  },
  {
    slug: 'calculator-tools',
    name: 'Calculator Tools',
    shortName: 'Calculator',
    description: 'Fast online calculators for percentage, storage capacity, download/upload times, electricity, and battery math.',
    iconName: 'Calculator',
    tone: 'rose',
    accentColor: 'rose',
    published: true,
    lastMod: '2026-12-22',
    seoTitle: 'Online Tech Calculator Tools — Fast & Accurate | RajTechBox',
    metaDescription: 'Calculate percentages, download and upload times, electricity consumption, battery capacity, charging time, and screen PPI in your browser.',
  },
  {
    slug: 'converter-tools',
    name: 'Converter Tools',
    shortName: 'Converter',
    description: 'Instant converters for MB/GB/TB, Mbps/MB/s, Watts/kW, mAh/Wh, Celsius/Fahrenheit, and binary/decimal values.',
    iconName: 'ArrowLeftRight',
    tone: 'plum',
    accentColor: 'lavender',
    published: true,
    lastMod: '2026-12-22',
    seoTitle: 'Tech Converter Tools — Data, Speed, Power & Unit Converters | RajTechBox',
    metaDescription: 'Convert MB to GB, Mbps to MB/s, Watts to kW, mAh to Wh, Celsius to Fahrenheit, and binary to decimal accurately with instant formulas.',
  },
  {
    slug: 'storage-tools',
    name: 'Storage Tools',
    shortName: 'Storage',
    description: 'Convert storage units, compare decimal vs binary disk sizes, and estimate photo, video, audio, and ZIP sizes.',
    iconName: 'HardDrive',
    tone: 'gold',
    accentColor: 'bronze',
    published: true,
    lastMod: '2026-12-22',
    seoTitle: 'Storage Tools — File Size & Capacity Calculators | RajTechBox',
    metaDescription: 'Free storage unit converter, real disk capacity calculator, and estimators for image, video, audio, and ZIP file compression.',
  },
  {
    slug: 'network-internet-tools',
    name: 'Network & Internet Tools',
    shortName: 'Network',
    description: 'Calculate internet speed, bandwidth, transfer times, CIDR subnets, ping units, Wi-Fi dBm signals, and IP info.',
    iconName: 'Wifi',
    tone: 'lavender',
    accentColor: 'lavender',
    published: true,
    lastMod: '2026-12-22',
    seoTitle: 'Network & Internet Tools — Subnet, Speed & Bandwidth | RajTechBox',
    metaDescription: 'Browser-side networking utilities including subnet calculator, bandwidth estimator, internet speed, ping converter, Wi-Fi signal, and IP inspector.',
  },
  {
    slug: 'battery-tools',
    name: 'Battery Tools',
    shortName: 'Battery',
    description: 'Estimate phone, laptop, and UPS battery backup times, convert mAh to Wh, and calculate power & electricity bills.',
    iconName: 'BatteryCharging',
    tone: 'bronze',
    accentColor: 'bronze',
    published: true,
    lastMod: '2026-12-22',
    seoTitle: 'Battery & Power Tools — Backup, Capacity & Bill Calculators | RajTechBox',
    metaDescription: 'Calculate battery backup duration, mAh to Wh capacity, UPS runtime, charging times, appliance power usage, and electricity bills.',
  },
  {
    slug: 'mobile-utilities',
    name: 'Mobile Utilities',
    shortName: 'Mobile',
    description: 'Everyday smartphone helpers including QR code generation, mobile screen checks, data planners, and aspect ratio.',
    iconName: 'Sliders',
    tone: 'rose',
    accentColor: 'rose',
    published: true,
    lastMod: '2026-12-22',
    seoTitle: 'Mobile Utilities — QR Code, Screen & Data Tools | RajTechBox',
    metaDescription: 'Touch-friendly mobile utility tools including QR code generator, viewport resolution checker, data usage estimator, and charging calculator.',
  },
  {
    slug: 'file-document-tools',
    name: 'File & Document Tools',
    shortName: 'Files',
    description: 'Size converters, ZIP compression ratio checks, word and character counters, and text formatting utilities.',
    iconName: 'FileArchive',
    tone: 'plum',
    accentColor: 'lavender',
    published: true,
    lastMod: '2026-12-22',
    seoTitle: 'File & Document Tools — Size, Compression & Text Helpers | RajTechBox',
    metaDescription: 'Convert file sizes, compute ZIP compression ratios, count words and characters, and convert text cases directly in your browser.',
  },
  {
    slug: 'image-media-tools',
    name: 'Image & Media Tools',
    shortName: 'Media',
    description: 'Estimate image, video, and audio file sizes, check display aspect ratios, PPI density, and convert color codes.',
    iconName: 'Image',
    tone: 'gold',
    accentColor: 'bronze',
    published: true,
    lastMod: '2026-12-22',
    seoTitle: 'Image & Media Tools — File Size, Ratio & Color Tools | RajTechBox',
    metaDescription: 'Calculate image, video, and audio file sizes, screen aspect ratio, pixel density (PPI), and HEX/RGB/HSL color values.',
  },
  {
    slug: 'security-privacy-tools',
    name: 'Security & Privacy Tools',
    shortName: 'Security',
    description: 'Generate strong random passwords, UUID v4 identifiers, Web Crypto SHA hashes, and Base64/URL encodings locally.',
    iconName: 'ShieldCheck',
    tone: 'plum',
    accentColor: 'lavender',
    published: true,
    lastMod: '2026-12-22',
    seoTitle: 'Security & Privacy Tools — Password, Hash & UUID | RajTechBox',
    metaDescription: 'Privacy-first security utilities running locally: strong password generator, SHA-256/512 hash generator, UUID v4, and Base64 encoder.',
  },
  {
    slug: 'system-tools',
    name: 'System Tools',
    shortName: 'System',
    description: 'Inspect timestamps, IP formats, CIDR subnets, RAM budgets, PSU wattage, and generate QR codes and UUIDs.',
    iconName: 'Settings2',
    tone: 'bronze',
    accentColor: 'bronze',
    published: true,
    lastMod: '2026-12-22',
    seoTitle: 'System Tools — Timestamp, PSU, RAM & QR Utilities | RajTechBox',
    metaDescription: 'Essential system and IT utilities including Unix timestamp converter, QR code generator, RAM usage estimator, and PSU wattage calculator.',
  },
  {
    slug: 'text-code-tools',
    name: 'Text & Code Tools',
    shortName: 'Text & Code',
    description: 'Convert text cases, count words, format and minify JSON, HTML, CSS, JavaScript, and test regular expressions.',
    iconName: 'Code2',
    tone: 'lavender',
    accentColor: 'lavender',
    published: true,
    lastMod: '2026-12-22',
    seoTitle: 'Text & Code Tools — Formatters, Case & Word Counter | RajTechBox',
    metaDescription: 'Format and minify JSON/HTML/CSS/JS, test regex, convert text cases, and count words and characters locally in your browser.',
  },
  {
    slug: 'data-unit-converter-tools',
    name: 'Data & Unit Converter Tools',
    shortName: 'Units',
    description: 'Convert digital data units, network bitrates, temperatures, electrical power, binary numbers, and timestamps.',
    iconName: 'Scale',
    tone: 'rose',
    accentColor: 'rose',
    published: true,
    lastMod: '2026-12-22',
    seoTitle: 'Data & Unit Converter Tools Online | RajTechBox',
    metaDescription: 'Convert bytes, KB, MB, GB, TB, Mbps, MB/s, Watts, kW, mAh, Wh, Celsius, Fahrenheit, and binary/decimal numbers accurately.',
  },
  {
    slug: 'hardware-device-tools',
    name: 'Hardware & Device Tools',
    shortName: 'Hardware',
    description: 'Tools for displays, PC power supplies, UPS backup systems, laptop RAM, charging adapters, and power consumption.',
    iconName: 'Cpu',
    tone: 'gold',
    accentColor: 'bronze',
    published: true,
    lastMod: '2026-12-22',
    seoTitle: 'Hardware & Device Tools — PSU, Display & UPS Calculators | RajTechBox',
    metaDescription: 'Estimate PC PSU wattage, UPS backup runtime, screen PPI and size, laptop RAM budget, and hardware electricity usage.',
  },
];
