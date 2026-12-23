export interface CountryConfig {
  slug: string;
  code: string;
  name: string;
  currencyCode: string;
  currencySymbol: string;
  temperatureUnit: 'C' | 'F';
  locale: string;
  description: string;
  recommendedToolSlugs: string[];
  popularCategories: string[];
  notes: string[];
}

/**
 * Verified general regional formatting preferences (currency symbols, locale,
 * and standard Celsius/Fahrenheit display preference). Users can freely override
 * every input inside every calculator. No invented technical standards.
 */
export const COUNTRIES: CountryConfig[] = [
  {
    slug: 'india',
    code: 'IN',
    name: 'India',
    currencyCode: 'INR',
    currencySymbol: '₹',
    temperatureUnit: 'C',
    locale: 'en-IN',
    description:
      'Tech calculators and device utilities pre-configured with INR (₹) currency formatting and Celsius temperature preference.',
    recommendedToolSlugs: [
      'electricity-bill-calculator',
      'mobile-data-usage-calculator',
      'ups-backup-calculator',
      'mobile-charging-time-calculator',
      'mbps-to-mbs-converter',
      'percentage-calculator',
    ],
    popularCategories: ['phone-tools', 'battery-tools', 'calculator-tools', 'converter-tools'],
    notes: [
      'Electricity and power cost estimators format amounts in Indian Rupees (₹).',
      'Temperature converter opens in Celsius (°C) by default and converts instantly to °F and K.',
      'Enter your actual local electricity tariff rate per kWh inside the bill calculator for accurate estimates.',
    ],
  },
  {
    slug: 'usa',
    code: 'US',
    name: 'USA',
    currencyCode: 'USD',
    currencySymbol: '$',
    temperatureUnit: 'F',
    locale: 'en-US',
    description:
      'Technology calculators and converters pre-configured with USD ($) currency formatting and Fahrenheit temperature preference.',
    recommendedToolSlugs: [
      'electricity-bill-calculator',
      'psu-wattage-estimator',
      'download-time-calculator',
      'subnet-calculator',
      'celsius-to-fahrenheit-converter',
      'laptop-battery-backup-estimator',
    ],
    popularCategories: ['laptop-tools', 'calculator-tools', 'network-internet-tools', 'hardware-device-tools'],
    notes: [
      'Cost calculators display totals in US Dollars ($).',
      'Temperature converter highlights Fahrenheit (°F) and Celsius (°C) side by side.',
      'All energy rates are user-entered so estimates match your utility plan.',
    ],
  },
  {
    slug: 'uk',
    code: 'GB',
    name: 'UK',
    currencyCode: 'GBP',
    currencySymbol: '£',
    temperatureUnit: 'C',
    locale: 'en-GB',
    description:
      'Online tech tools and calculators pre-configured with GBP (£) currency formatting and Celsius temperature preference.',
    recommendedToolSlugs: [
      'electricity-bill-calculator',
      'mbps-to-mbs-converter',
      'bandwidth-calculator',
      'phone-storage-calculator',
      'percentage-calculator',
      'watt-to-kilowatt-converter',
    ],
    popularCategories: ['calculator-tools', 'converter-tools', 'phone-tools', 'network-internet-tools'],
    notes: [
      'Electricity bill outputs format in British Pounds (£).',
      'Temperature tools display Celsius (°C) first with Fahrenheit and Kelvin equivalents.',
      'Enter your own unit rate per kWh from your energy bill for exact totals.',
    ],
  },
  {
    slug: 'canada',
    code: 'CA',
    name: 'Canada',
    currencyCode: 'CAD',
    currencySymbol: 'CA$',
    temperatureUnit: 'C',
    locale: 'en-CA',
    description:
      'Tech utilities and calculators formatted with CAD (CA$) currency and Celsius temperature preference.',
    recommendedToolSlugs: [
      'electricity-bill-calculator',
      'data-transfer-time-calculator',
      'laptop-power-consumption-calculator',
      'celsius-to-fahrenheit-converter',
      'storage-unit-converter',
      'wifi-signal-converter',
    ],
    popularCategories: ['laptop-tools', 'converter-tools', 'storage-tools', 'battery-tools'],
    notes: [
      'Cost totals display in Canadian Dollars (CA$).',
      'Temperature converter starts in Celsius (°C) and supports instant conversion to °F.',
      'All unit calculations use transparent mathematical formulas you can verify.',
    ],
  },
  {
    slug: 'australia',
    code: 'AU',
    name: 'Australia',
    currencyCode: 'AUD',
    currencySymbol: 'A$',
    temperatureUnit: 'C',
    locale: 'en-AU',
    description:
      'Device, network, and power calculators formatted with AUD (A$) currency and Celsius temperature preference.',
    recommendedToolSlugs: [
      'electricity-bill-calculator',
      'battery-backup-calculator',
      'internet-speed-calculator',
      'mobile-battery-backup-estimator',
      'mb-to-gb-converter',
      'qr-code-generator',
    ],
    popularCategories: ['battery-tools', 'phone-tools', 'network-internet-tools', 'storage-tools'],
    notes: [
      'Power cost tools display amounts in Australian Dollars (A$).',
      'Temperature conversion defaults to Celsius (°C).',
      'You can input your exact tariff per kWh directly inside the calculator.',
    ],
  },
  {
    slug: 'germany',
    code: 'DE',
    name: 'Germany',
    currencyCode: 'EUR',
    currencySymbol: '€',
    temperatureUnit: 'C',
    locale: 'de-DE',
    description:
      'Browser-based tech tools pre-configured with EUR (€) currency formatting and Celsius temperature preference.',
    recommendedToolSlugs: [
      'electricity-bill-calculator',
      'power-usage-calculator',
      'psu-wattage-estimator',
      'subnet-calculator',
      'file-size-converter',
      'password-generator',
    ],
    popularCategories: ['battery-tools', 'hardware-device-tools', 'security-privacy-tools', 'network-internet-tools'],
    notes: [
      'Energy cost estimates format amounts in Euros (€).',
      'Storage converters clearly show both decimal SI (GB) and binary IEC (GiB) units.',
      'Every calculation runs locally in your browser without sending data abroad.',
    ],
  },
  {
    slug: 'france',
    code: 'FR',
    name: 'France',
    currencyCode: 'EUR',
    currencySymbol: '€',
    temperatureUnit: 'C',
    locale: 'fr-FR',
    description:
      'Everyday tech calculators and converters formatted with EUR (€) currency and Celsius temperature preference.',
    recommendedToolSlugs: [
      'electricity-bill-calculator',
      'video-file-size-estimator',
      'image-size-calculator',
      'gb-to-mb-converter',
      'percentage-calculator',
      'text-case-converter',
    ],
    popularCategories: ['image-media-tools', 'storage-tools', 'converter-tools', 'text-code-tools'],
    notes: [
      'Cost estimators use Euro (€) symbols for convenient bill calculations.',
      'Temperature tools open with Celsius (°C) as the starting unit.',
      'Zero personal data leaves your browser.',
    ],
  },
  {
    slug: 'uae',
    code: 'AE',
    name: 'UAE',
    currencyCode: 'AED',
    currencySymbol: 'AED ',
    temperatureUnit: 'C',
    locale: 'en-AE',
    description:
      'Smart tech tools and calculators formatted with AED currency display and Celsius temperature preference.',
    recommendedToolSlugs: [
      'electricity-bill-calculator',
      'phone-storage-calculator',
      'upload-time-calculator',
      'laptop-screen-size-calculator',
      'ppi-calculator',
      'qr-code-generator',
    ],
    popularCategories: ['phone-tools', 'laptop-tools', 'mobile-utilities', 'calculator-tools'],
    notes: [
      'Electricity cost estimates display in UAE Dirhams (AED).',
      'Temperature conversion defaults to Celsius (°C).',
      'Enter your actual per-kWh rate to match your monthly utility statement.',
    ],
  },
  {
    slug: 'singapore',
    code: 'SG',
    name: 'Singapore',
    currencyCode: 'SGD',
    currencySymbol: 'S$',
    temperatureUnit: 'C',
    locale: 'en-SG',
    description:
      'Fast browser utilities formatted with SGD (S$) currency display and Celsius temperature preference.',
    recommendedToolSlugs: [
      'electricity-bill-calculator',
      'bandwidth-calculator',
      'ping-converter',
      'laptop-download-time-calculator',
      'binary-to-decimal-converter',
      'uuid-generator',
    ],
    popularCategories: ['network-internet-tools', 'laptop-tools', 'system-tools', 'data-unit-converter-tools'],
    notes: [
      'Cost tools display estimates in Singapore Dollars (S$).',
      'Network and speed tools use standard Mbps / MB/s / GiB calculations.',
      'No account or sign-up required for any tool.',
    ],
  },
  {
    slug: 'japan',
    code: 'JP',
    name: 'Japan',
    currencyCode: 'JPY',
    currencySymbol: '¥',
    temperatureUnit: 'C',
    locale: 'ja-JP',
    description:
      'Precision tech calculators and unit converters formatted with JPY (¥) currency and Celsius temperature preference.',
    recommendedToolSlugs: [
      'electricity-bill-calculator',
      'mah-to-wh-converter',
      'battery-capacity-calculator',
      'phone-screen-resolution-checker',
      'aspect-ratio-calculator',
      'audio-file-size-estimator',
    ],
    popularCategories: ['battery-tools', 'phone-tools', 'image-media-tools', 'hardware-device-tools'],
    notes: [
      'Power cost calculators display amounts in Japanese Yen (¥).',
      'Temperature conversion defaults to Celsius (°C).',
      'All converters run immediately inside your browser.',
    ],
  },
];

export function getCountryBySlug(slug: string): CountryConfig | undefined {
  const normalized = slug.trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  return COUNTRIES.find((c) => c.slug === normalized);
}
