import type { CategoryIconName, MedallionTone } from './categories';

export type DeviceTypeTag = 'Phone' | 'Laptop' | 'Desktop' | 'Network' | 'General';
export type ToolTypeTag = 'Calculator' | 'Converter' | 'Estimator' | 'Checker' | 'Generator' | 'Formatter';

export interface TechFieldDef {
  key: string;
  label: string;
  type: 'number' | 'select';
  defaultValue: number | string;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  options?: Array<{ label: string; value: string }>;
  helper?: string;
}

export interface TechResultRow {
  label: string;
  value: string;
  highlight?: boolean;
  note?: string;
}

export interface TechComputationResult {
  error?: string;
  primaryLabel?: string;
  primaryValue?: string;
  primarySub?: string;
  rows: TechResultRow[];
  formulaUsed: string;
  copySummary: string;
}

export interface TechToolSpec {
  slug: string;
  name: string;
  primaryCategory: string;
  categories: string[];
  iconName: CategoryIconName;
  tone: MedallionTone;
  deviceTypes: DeviceTypeTag[];
  toolType: ToolTypeTag;
  shortDescription: string;
  description: string;
  keywords: string[];
  featured?: boolean;
  popular?: boolean;
  recentlyAdded?: boolean;
  formulaNote: string;
  tips: string[];
  faqs: Array<{ question: string; answer: string }>;
  relatedSlugs: string[];
  /** Present when tool uses the generic schema-driven calculator/converter engine */
  mode: 'schema' | 'custom';
  fields?: TechFieldDef[];
  compute?: (
    values: Record<string, string>,
    ctx: { currencySymbol: string; currencyCode: string; tempUnit: 'C' | 'F' },
  ) => TechComputationResult;
  exampleInputText?: string;
  exampleOutputText?: string;
}

import {
  calculateScreenMetrics,
  calculateTransferTimeSeconds,
  formatDuration,
  formatNumber,
} from '../utils/techCalculations';

function numVal(values: Record<string, string>, key: string): number {
  const raw = (values[key] ?? '').trim();
  if (raw === '') return NaN;
  return Number(raw);
}

const STORAGE_UNIT_OPTIONS = [
  { label: 'Bytes (B)', value: 'B' },
  { label: 'Kilobytes (KB)', value: 'KB' },
  { label: 'Megabytes (MB)', value: 'MB' },
  { label: 'Gigabytes (GB)', value: 'GB' },
  { label: 'Terabytes (TB)', value: 'TB' },
  { label: 'Petabytes (PB)', value: 'PB' },
];

const FILE_SIZE_UNIT_OPTIONS = [
  { label: 'KB', value: 'KB' },
  { label: 'MB', value: 'MB' },
  { label: 'GB', value: 'GB' },
  { label: 'TB', value: 'TB' },
];

const SPEED_UNIT_OPTIONS = [
  { label: 'Kbps', value: 'Kbps' },
  { label: 'Mbps', value: 'Mbps' },
  { label: 'Gbps', value: 'Gbps' },
  { label: 'KB/s', value: 'KB/s' },
  { label: 'MB/s', value: 'MB/s' },
  { label: 'GB/s', value: 'GB/s' },
];

export const TECH_TOOL_SPECS: TechToolSpec[] = [
  /* =========================================================================
   * A. PHONE TOOLS (8)
   * ========================================================================= */
  {
    slug: 'phone-screen-resolution-checker',
    name: 'Phone Screen Resolution Checker',
    primaryCategory: 'phone-tools',
    categories: ['phone-tools', 'mobile-utilities', 'hardware-device-tools'],
    iconName: 'Smartphone',
    tone: 'lavender',
    deviceTypes: ['Phone'],
    toolType: 'Checker',
    shortDescription: 'Inspect your current viewport, physical resolution, DPR, and orientation plus manual lookup.',
    description:
      'Detect your live browser viewport width, height, devicePixelRatio (DPR), estimated physical pixel resolution, and screen orientation. Also test any custom phone width and height manually.',
    keywords: ['phone resolution', 'screen checker', 'viewport', 'dpr', 'mobile display', 'device pixel ratio'],
    featured: true,
    popular: true,
    recentlyAdded: true,
    formulaNote: 'Physical Resolution = CSS Viewport × devicePixelRatio (DPR)',
    tips: [
      'Rotate your phone or resize your browser window to see live viewport metrics update instantly.',
      'Modern smartphones commonly use a DPR of 2x or 3x for crisp HiDPI text rendering.',
    ],
    faqs: [
      {
        question: 'Why does the detected width differ from my phone spec sheet?',
        answer:
          'Browsers report CSS logical pixels (e.g., 390×844) scaled by the device pixel ratio (e.g., 3x) to match physical display pixels (1170×2532).',
      },
    ],
    relatedSlugs: ['ppi-calculator', 'screen-size-calculator', 'aspect-ratio-calculator', 'laptop-display-resolution-checker'],
    mode: 'custom',
    exampleInputText: 'Live device screen API + Manual 1080 × 2400 px',
    exampleOutputText: 'Aspect Ratio: 9:20 · Total Pixels: 2,592,000 px (2.59 MP)',
  },
  {
    slug: 'screen-size-calculator',
    name: 'Screen Size Calculator',
    primaryCategory: 'phone-tools',
    categories: ['phone-tools', 'laptop-tools', 'hardware-device-tools', 'calculator-tools'],
    iconName: 'Monitor',
    tone: 'bronze',
    deviceTypes: ['Phone', 'Laptop', 'Desktop'],
    toolType: 'Calculator',
    shortDescription: 'Find exact physical width, height, and viewing area in inches and cm from diagonal & ratio.',
    description:
      'Calculate real-world physical display width, height, and total surface area for smartphones, tablets, laptops, or monitors using diagonal inches and aspect ratio.',
    keywords: ['screen size', 'display dimensions', 'diagonal to width height', 'screen area'],
    popular: true,
    recentlyAdded: true,
    formulaNote: 'θ = atan(H / W) · Width = D × cos(θ) · Height = D × sin(θ)',
    tips: ['Use 19.5:9 or 20:9 for modern smartphones, 16:10 for productivity laptops, and 16:9 for TVs.'],
    faqs: [
      {
        question: 'Is a 6.7-inch phone always larger than a 6.1-inch phone?',
        answer:
          'Usually yes, though a taller narrow ratio (like 21:9) has slightly less total screen area than a wider ratio (like 16:9) at the same diagonal.',
      },
    ],
    relatedSlugs: ['ppi-calculator', 'aspect-ratio-calculator', 'laptop-screen-size-calculator'],
    mode: 'schema',
    fields: [
      { key: 'diagonal', label: 'Diagonal Size', type: 'number', defaultValue: 6.7, min: 0.5, max: 200, step: 0.1, unit: 'inches' },
      { key: 'ratioW', label: 'Aspect Width', type: 'number', defaultValue: 9, min: 1, max: 100, step: 0.1 },
      { key: 'ratioH', label: 'Aspect Height', type: 'number', defaultValue: 19.5, min: 1, max: 100, step: 0.1 },
    ],
    exampleInputText: 'Diagonal: 6.7" · Ratio: 9:19.5',
    exampleOutputText: 'Width: 2.81" (7.14 cm) · Height: 6.08" (15.46 cm)',
    compute(v) {
      const d = numVal(v, 'diagonal');
      const rw = numVal(v, 'ratioW');
      const rh = numVal(v, 'ratioH');
      if (!Number.isFinite(d) || d <= 0 || !Number.isFinite(rw) || rw <= 0 || !Number.isFinite(rh) || rh <= 0) {
        return { error: 'Enter positive numbers for diagonal size and aspect ratio.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const m = calculateScreenMetrics(rw, rh, d);
      return {
        primaryLabel: 'Physical Screen Dimensions',
        primaryValue: `${m.widthInches.toFixed(2)}" × ${m.heightInches.toFixed(2)}"`,
        primarySub: `${m.widthCm.toFixed(2)} cm × ${m.heightCm.toFixed(2)} cm`,
        rows: [
          { label: 'Width', value: `${m.widthInches.toFixed(2)} in (${m.widthCm.toFixed(2)} cm)` },
          { label: 'Height', value: `${m.heightInches.toFixed(2)} in (${m.heightCm.toFixed(2)} cm)` },
          { label: 'Diagonal', value: `${d.toFixed(2)} in (${(d * 2.54).toFixed(2)} cm)` },
          { label: 'Screen Area', value: `${m.areaSqIn.toFixed(2)} in² (${m.areaSqCm.toFixed(2)} cm²)`, highlight: true },
        ],
        formulaUsed: 'Width = D × cos(atan(H/W)), Height = D × sin(atan(H/W)), Area = Width × Height',
        copySummary: `${d}" (${rw}:${rh}) = ${m.widthInches.toFixed(2)}" × ${m.heightInches.toFixed(2)}" (${m.widthCm.toFixed(2)} × ${m.heightCm.toFixed(2)} cm), Area: ${m.areaSqCm.toFixed(2)} cm²`,
      };
    },
  },
  {
    slug: 'ppi-calculator',
    name: 'PPI Calculator',
    primaryCategory: 'phone-tools',
    categories: ['phone-tools', 'calculator-tools', 'image-media-tools', 'hardware-device-tools'],
    iconName: 'Gauge',
    tone: 'rose',
    deviceTypes: ['Phone', 'Laptop', 'Desktop'],
    toolType: 'Calculator',
    shortDescription: 'Calculate Pixels Per Inch (PPI), dot pitch, megapixels, and physical dimensions for any display.',
    description:
      'Measure true pixel density (PPI) for smartphones, tablets, laptops, and desktop monitors. Shows total megapixels, diagonal pixels, dot pitch in millimeters, and reduced aspect ratio.',
    keywords: ['ppi calculator', 'screen ppi', 'pixel density', 'dpi', 'dot pitch', 'retina'],
    featured: true,
    popular: true,
    recentlyAdded: true,
    formulaNote: 'PPI = √(Width² + Height²) ÷ Diagonal (inches)',
    tips: ['Smartphones generally look very sharp above 380–450 PPI at normal handheld viewing distance.'],
    faqs: [
      { question: 'What is dot pitch?', answer: 'Dot pitch is the physical distance between the centers of two adjacent pixels (25.4 ÷ PPI in mm).' },
    ],
    relatedSlugs: ['screen-size-calculator', 'aspect-ratio-calculator', 'phone-screen-resolution-checker'],
    mode: 'schema',
    fields: [
      { key: 'width', label: 'Horizontal Resolution', type: 'number', defaultValue: 1080, min: 1, max: 32768, step: 1, unit: 'px' },
      { key: 'height', label: 'Vertical Resolution', type: 'number', defaultValue: 2400, min: 1, max: 32768, step: 1, unit: 'px' },
      { key: 'diagonal', label: 'Diagonal Size', type: 'number', defaultValue: 6.5, min: 0.5, max: 200, step: 0.1, unit: 'inches' },
    ],
    exampleInputText: '1080 × 2400 px at 6.5 inches',
    exampleOutputText: '405.12 PPI · Dot Pitch: 0.0627 mm · Ratio: 9:20',
    compute(v) {
      const w = numVal(v, 'width');
      const h = numVal(v, 'height');
      const d = numVal(v, 'diagonal');
      if (!Number.isFinite(w) || w <= 0 || !Number.isFinite(h) || h <= 0 || !Number.isFinite(d) || d <= 0) {
        return { error: 'Enter positive values for width, height, and diagonal screen size.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const m = calculateScreenMetrics(w, h, d);
      return {
        primaryLabel: 'Pixel Density',
        primaryValue: `${m.ppi.toFixed(2)} PPI`,
        primarySub: `${m.ratioW}:${m.ratioH} aspect · ${m.megapixels.toFixed(2)} MP`,
        rows: [
          { label: 'Diagonal Pixels', value: `${m.diagPx.toFixed(1)} px` },
          { label: 'Dot Pitch', value: `${m.dotPitchMm.toFixed(4)} mm`, highlight: true },
          { label: 'Total Pixels', value: `${Math.round(m.totalPixels).toLocaleString('en-US')} px` },
          { label: 'Physical Width × Height', value: `${m.widthInches.toFixed(2)}" × ${m.heightInches.toFixed(2)}"` },
          { label: 'Simplified Ratio', value: `${m.ratioW}:${m.ratioH}` },
        ],
        formulaUsed: 'PPI = √(W² + H²) / Diagonal; Dot Pitch (mm) = 25.4 / PPI',
        copySummary: `${w}×${h} at ${d}" = ${m.ppi.toFixed(2)} PPI, ${m.ratioW}:${m.ratioH}, Dot Pitch ${m.dotPitchMm.toFixed(4)} mm`,
      };
    },
  },
  {
    slug: 'aspect-ratio-calculator',
    name: 'Aspect Ratio Calculator',
    primaryCategory: 'phone-tools',
    categories: ['phone-tools', 'calculator-tools', 'image-media-tools', 'mobile-utilities'],
    iconName: 'Image',
    tone: 'plum',
    deviceTypes: ['Phone', 'Laptop', 'Desktop', 'General'],
    toolType: 'Calculator',
    shortDescription: 'Simplify any width and height into its exact aspect ratio and calculate matching scaled sizes.',
    description:
      'Reduce pixel dimensions to the simplest whole-number aspect ratio (such as 16:9, 20:9, or 4:3) and compute a proportional target height from any desired new width.',
    keywords: ['aspect ratio', 'screen ratio', 'video ratio', 'resize proportion', '16:9', '20:9'],
    popular: true,
    recentlyAdded: true,
    formulaNote: 'Simplified Ratio = (W ÷ GCD) : (H ÷ GCD) · New Height = New Width × (H ÷ W)',
    tips: ['Enter a target width below the original dimensions to resize photos or videos without stretching.'],
    faqs: [{ question: 'What is GCD?', answer: 'Greatest Common Divisor is the largest integer that divides both width and height evenly.' }],
    relatedSlugs: ['ppi-calculator', 'screen-size-calculator', 'image-size-calculator'],
    mode: 'schema',
    fields: [
      { key: 'width', label: 'Original Width', type: 'number', defaultValue: 1920, min: 1, max: 50000, step: 1, unit: 'px' },
      { key: 'height', label: 'Original Height', type: 'number', defaultValue: 1080, min: 1, max: 50000, step: 1, unit: 'px' },
      { key: 'newWidth', label: 'Target Width (Optional Scale)', type: 'number', defaultValue: 1280, min: 1, max: 50000, step: 1, unit: 'px' },
    ],
    exampleInputText: '1920 × 1080 px → Target Width 1280 px',
    exampleOutputText: 'Ratio: 16:9 (1.778:1) · Scaled Size: 1280 × 720 px',
    compute(v) {
      const w = numVal(v, 'width');
      const h = numVal(v, 'height');
      const nw = numVal(v, 'newWidth');
      if (!Number.isFinite(w) || w <= 0 || !Number.isFinite(h) || h <= 0) {
        return { error: 'Enter positive numbers for width and height.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const m = calculateScreenMetrics(w, h, 1);
      const scaledHeight = Number.isFinite(nw) && nw > 0 ? (nw * h) / w : NaN;
      return {
        primaryLabel: 'Aspect Ratio',
        primaryValue: `${m.ratioW}:${m.ratioH}`,
        primarySub: `Decimal ratio ${m.aspectDecimal.toFixed(3)}:1`,
        rows: [
          { label: 'Original Size', value: `${w} × ${h} px` },
          { label: 'Orientation', value: w > h ? 'Landscape' : w < h ? 'Portrait' : 'Square' },
          ...(Number.isFinite(scaledHeight)
            ? [{ label: 'Scaled Dimensions', value: `${nw} × ${Math.round(scaledHeight)} px`, highlight: true }]
            : []),
          { label: 'Inverse Ratio', value: `${(h / w).toFixed(3)}:1` },
        ],
        formulaUsed: 'GCD reduction for exact integer ratio; New Height = New Width × (H / W)',
        copySummary: `${w}×${h} → Ratio ${m.ratioW}:${m.ratioH} (${m.aspectDecimal.toFixed(3)}:1)${Number.isFinite(scaledHeight) ? ` | Scaled: ${nw}×${Math.round(scaledHeight)}` : ''}`,
      };
    },
  },
  {
    slug: 'mobile-data-usage-calculator',
    name: 'Mobile Data Usage Calculator',
    primaryCategory: 'phone-tools',
    categories: ['phone-tools', 'mobile-utilities', 'network-internet-tools', 'calculator-tools'],
    iconName: 'Wifi',
    tone: 'lavender',
    deviceTypes: ['Phone'],
    toolType: 'Estimator',
    shortDescription: 'Estimate daily and monthly cellular data consumption for streaming, browsing, calls, and social apps.',
    description:
      'Plan your mobile data pack by entering approximate hours per day of video streaming, social media, audio streaming, web browsing, and video calls.',
    keywords: ['mobile data calculator', 'data usage', 'gb per month', '4g data', '5g data plan'],
    popular: true,
    recentlyAdded: true,
    formulaNote: 'Total GB = Daily MB × Days ÷ 1000',
    tips: ['Streaming HD/1080p video typically consumes 1.5–3 GB per hour, while music streaming uses about 70–150 MB per hour.'],
    faqs: [{ question: 'Are these estimates exact?', answer: 'Bitrates vary by app and adaptive streaming quality. Enter your own expected MB/hour or adjust daily usage.' }],
    relatedSlugs: ['download-time-calculator', 'bandwidth-calculator', 'phone-storage-calculator'],
    mode: 'schema',
    fields: [
      { key: 'videoHours', label: 'Video Streaming / Day', type: 'number', defaultValue: 1.5, min: 0, max: 24, step: 0.25, unit: 'hrs' },
      { key: 'videoMbPerHr', label: 'Video Quality Rate', type: 'select', defaultValue: '1000', options: [{ label: '480p SD (~500 MB/hr)', value: '500' }, { label: '720p HD (~1,000 MB/hr)', value: '1000' }, { label: '1080p FHD (~2,200 MB/hr)', value: '2200' }, { label: '4K UHD (~7,000 MB/hr)', value: '7000' }] },
      { key: 'socialHours', label: 'Social & Browsing / Day', type: 'number', defaultValue: 2, min: 0, max: 24, step: 0.25, unit: 'hrs' },
      { key: 'audioHours', label: 'Music / Podcast / Day', type: 'number', defaultValue: 1, min: 0, max: 24, step: 0.25, unit: 'hrs' },
      { key: 'callHours', label: 'Video Calls / Day', type: 'number', defaultValue: 0.5, min: 0, max: 24, step: 0.25, unit: 'hrs' },
      { key: 'days', label: 'Billing Cycle Days', type: 'number', defaultValue: 30, min: 1, max: 365, step: 1, unit: 'days' },
    ],
    exampleInputText: '1.5h 720p video + 2h social + 1h audio + 0.5h call / day × 30 days',
    exampleOutputText: '~67.5 GB / month (2.25 GB / day)',
    compute(v) {
      const vh = numVal(v, 'videoHours');
      const vr = numVal(v, 'videoMbPerHr');
      const sh = numVal(v, 'socialHours');
      const ah = numVal(v, 'audioHours');
      const ch = numVal(v, 'callHours');
      const days = numVal(v, 'days');
      if ([vh, vr, sh, ah, ch, days].some((x) => !Number.isFinite(x) || x < 0) || days < 1) {
        return { error: 'Enter valid non-negative hours and at least 1 day.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const dailyMb = vh * vr + sh * 180 + ah * 90 + ch * 600;
      const dailyGb = dailyMb / 1000;
      const totalGb = (dailyMb * days) / 1000;
      return {
        primaryLabel: `Estimated ${days}-Day Data Usage`,
        primaryValue: `${totalGb.toFixed(2)} GB`,
        primarySub: `${dailyGb.toFixed(2)} GB per day (${Math.round(dailyMb).toLocaleString('en-US')} MB/day)`,
        rows: [
          { label: 'Video Streaming / Day', value: `${((vh * vr) / 1000).toFixed(2)} GB` },
          { label: 'Social & Browsing / Day (~180 MB/hr)', value: `${((sh * 180) / 1000).toFixed(2)} GB` },
          { label: 'Audio Streaming / Day (~90 MB/hr)', value: `${((ah * 90) / 1000).toFixed(2)} GB` },
          { label: 'Video Calls / Day (~600 MB/hr)', value: `${((ch * 600) / 1000).toFixed(2)} GB` },
          { label: 'Recommended Monthly Plan', value: `${Math.ceil(totalGb * 1.15)} GB (with 15% buffer)`, highlight: true },
        ],
        formulaUsed: 'Daily MB = (Video hrs × Rate) + (Social hrs × 180) + (Audio hrs × 90) + (Calls hrs × 600)',
        copySummary: `Estimated data usage: ${totalGb.toFixed(2)} GB / ${days} days (${dailyGb.toFixed(2)} GB/day)`,
      };
    },
  },
  {
    slug: 'mobile-battery-backup-estimator',
    name: 'Mobile Battery Backup Estimator',
    primaryCategory: 'phone-tools',
    categories: ['phone-tools', 'battery-tools', 'mobile-utilities'],
    iconName: 'BatteryCharging',
    tone: 'gold',
    deviceTypes: ['Phone'],
    toolType: 'Estimator',
    shortDescription: 'Estimate phone screen-on runtime from battery mAh, health percentage, and average power draw.',
    description:
      'Estimate how many hours your smartphone battery can last based on its rated mAh capacity, current battery health %, and typical power draw in mA (light browsing, streaming, or gaming).',
    keywords: ['mobile battery backup', 'phone battery runtime', 'mah hours', 'screen on time'],
    recentlyAdded: true,
    formulaNote: 'Hours = (Capacity mAh × Health %) ÷ Average Draw (mA)',
    tips: ['Typical screen-on draw is ~300–450 mA for light use, ~550–700 mA for video/social, and ~900–1400 mA for 3D gaming.'],
    faqs: [{ question: 'Why does battery health lower runtime?', answer: 'Aged lithium-ion batteries hold fewer mAh than their factory rating, directly reducing runtime.' }],
    relatedSlugs: ['mobile-charging-time-calculator', 'mah-to-wh-converter', 'battery-backup-calculator'],
    mode: 'schema',
    fields: [
      { key: 'mah', label: 'Battery Capacity', type: 'number', defaultValue: 5000, min: 100, max: 50000, step: 100, unit: 'mAh' },
      { key: 'health', label: 'Battery Health', type: 'number', defaultValue: 92, min: 10, max: 100, step: 1, unit: '%' },
      { key: 'draw', label: 'Average Usage Draw', type: 'number', defaultValue: 550, min: 20, max: 5000, step: 25, unit: 'mA' },
      { key: 'voltage', label: 'Nominal Voltage', type: 'number', defaultValue: 3.85, min: 3, max: 5, step: 0.05, unit: 'V' },
    ],
    exampleInputText: '5000 mAh · 92% health · 550 mA draw',
    exampleOutputText: '8h 21m estimated runtime (17.71 Wh usable)',
    compute(v) {
      const mah = numVal(v, 'mah');
      const health = numVal(v, 'health');
      const draw = numVal(v, 'draw');
      const volts = numVal(v, 'voltage');
      if (!Number.isFinite(mah) || mah <= 0 || !Number.isFinite(health) || health <= 0 || health > 100 || !Number.isFinite(draw) || draw <= 0 || !Number.isFinite(volts) || volts <= 0) {
        return { error: 'Enter valid positive values (health between 1 and 100%).', rows: [], formulaUsed: '', copySummary: '' };
      }
      const effectiveMah = mah * (health / 100);
      const hours = effectiveMah / draw;
      const wh = (effectiveMah * volts) / 1000;
      return {
        primaryLabel: 'Estimated Screen-On Runtime',
        primaryValue: formatDuration(hours * 3600),
        primarySub: `${hours.toFixed(2)} hours continuous use`,
        rows: [
          { label: 'Effective Capacity', value: `${Math.round(effectiveMah).toLocaleString('en-US')} mAh` },
          { label: 'Usable Energy', value: `${wh.toFixed(2)} Wh`, highlight: true },
          { label: 'Light Use Estimate (350 mA)', value: formatDuration((effectiveMah / 350) * 3600) },
          { label: 'Heavy Gaming Estimate (1100 mA)', value: formatDuration((effectiveMah / 1100) * 3600) },
        ],
        formulaUsed: 'Runtime (hrs) = (mAh × Health%) / Draw (mA); Wh = (mAh × V) / 1000',
        copySummary: `${mah} mAh @ ${health}% health, ${draw} mA draw = ~${hours.toFixed(2)} hrs (${wh.toFixed(2)} Wh)`,
      };
    },
  },
  {
    slug: 'phone-storage-calculator',
    name: 'Phone Storage Calculator',
    primaryCategory: 'phone-tools',
    categories: ['phone-tools', 'storage-tools', 'mobile-utilities'],
    iconName: 'HardDrive',
    tone: 'bronze',
    deviceTypes: ['Phone'],
    toolType: 'Calculator',
    shortDescription: 'Estimate real usable phone storage and how many photos, videos, apps, or songs fit inside.',
    description:
      'Compare advertised smartphone storage (128 GB, 256 GB, 512 GB) against real formatted capacity minus operating system space, then see how many photos, minutes of video, or songs remain.',
    keywords: ['phone storage calculator', 'usable storage', 'how many photos fit', '128gb real space'],
    recentlyAdded: true,
    formulaNote: 'Usable GB = (Advertised GB × 0.9313) − System OS GB',
    tips: ['Operating systems and preinstalled apps typically reserve 14–28 GB on modern smartphones.'],
    faqs: [{ question: 'Why is 128 GB less than 128 GB on my phone?', answer: 'Manufacturers use decimal GB (1,000³ bytes), whereas operating systems often display binary GiB (1,024³ bytes) and reserve space for the OS.' }],
    relatedSlugs: ['data-storage-calculator', 'image-size-calculator', 'video-file-size-estimator'],
    mode: 'schema',
    fields: [
      { key: 'totalGb', label: 'Advertised Storage', type: 'select', defaultValue: '128', options: [{ label: '64 GB', value: '64' }, { label: '128 GB', value: '128' }, { label: '256 GB', value: '256' }, { label: '512 GB', value: '512' }, { label: '1024 GB (1 TB)', value: '1024' }] },
      { key: 'osGb', label: 'OS & System Reserved', type: 'number', defaultValue: 18, min: 0, max: 200, step: 1, unit: 'GB' },
      { key: 'appsGb', label: 'Apps & Games Space', type: 'number', defaultValue: 22, min: 0, max: 900, step: 1, unit: 'GB' },
    ],
    exampleInputText: '128 GB phone · 18 GB OS · 22 GB apps',
    exampleOutputText: '79.21 GiB free (~22,600 photos or ~41 hrs 1080p video)',
    compute(v) {
      const total = numVal(v, 'totalGb');
      const os = numVal(v, 'osGb');
      const apps = numVal(v, 'appsGb');
      if (!Number.isFinite(total) || total <= 0 || !Number.isFinite(os) || os < 0 || !Number.isFinite(apps) || apps < 0) {
        return { error: 'Enter valid non-negative storage values.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const formattedGiB = (total * 1e9) / 1024 ** 3;
      const freeGiB = formattedGiB - os - apps;
      if (freeGiB < 0) {
        return { error: 'OS + Apps exceed total formatted storage capacity.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const freeMb = freeGiB * 1024;
      return {
        primaryLabel: 'Estimated Free Space',
        primaryValue: `${freeGiB.toFixed(2)} GiB`,
        primarySub: `From ${formattedGiB.toFixed(1)} GiB formatted total`,
        rows: [
          { label: 'Formatted Capacity (Binary GiB)', value: `${formattedGiB.toFixed(2)} GiB` },
          { label: 'Photos (~3.5 MB JPEG)', value: `${Math.floor(freeMb / 3.5).toLocaleString('en-US')} photos`, highlight: true },
          { label: '1080p Video (~1.9 GB/hr)', value: `${(freeGiB / 1.9).toFixed(1)} hours` },
          { label: '4K 30fps Video (~21 GB/hr)', value: `${(freeGiB / 21).toFixed(1)} hours` },
          { label: 'Songs (~6 MB MP3/AAC)', value: `${Math.floor(freeMb / 6).toLocaleString('en-US')} songs` },
        ],
        formulaUsed: 'Formatted GiB = Advertised GB × 1000³ / 1024³; Free = Formatted − OS − Apps',
        copySummary: `${total} GB phone (${os} GB OS, ${apps} GB apps) → ${freeGiB.toFixed(2)} GiB free`,
      };
    },
  },
  {
    slug: 'mobile-charging-time-calculator',
    name: 'Mobile Charging Time Calculator',
    primaryCategory: 'phone-tools',
    categories: ['phone-tools', 'battery-tools', 'mobile-utilities', 'calculator-tools'],
    iconName: 'Zap',
    tone: 'gold',
    deviceTypes: ['Phone'],
    toolType: 'Calculator',
    shortDescription: 'Estimate smartphone charge time from battery size, start/target %, charger watts, and efficiency.',
    description:
      'Calculate realistic smartphone charging time accounting for charging conversion loss and lithium-ion trickle slowdown near 80–100%.',
    keywords: ['charging time calculator', 'phone fast charge', 'watt to charge time', 'battery charge'],
    popular: true,
    recentlyAdded: true,
    formulaNote: 'Time (hrs) = [Wh needed ÷ (Charger W × Efficiency)] × Taper Factor',
    tips: ['Charging from 0% to 80% is much faster than 80% to 100% because phones taper current to protect battery health.'],
    faqs: [{ question: 'Why is charger efficiency around 78–85%?', answer: 'Some energy converts to heat inside the adapter, cable, and phone charging circuit.' }],
    relatedSlugs: ['charging-time-calculator', 'mobile-battery-backup-estimator', 'mah-to-wh-converter'],
    mode: 'schema',
    fields: [
      { key: 'mah', label: 'Battery Capacity', type: 'number', defaultValue: 5000, min: 200, max: 30000, step: 100, unit: 'mAh' },
      { key: 'voltage', label: 'Battery Voltage', type: 'number', defaultValue: 3.85, min: 3, max: 5, step: 0.05, unit: 'V' },
      { key: 'watts', label: 'Charger Power', type: 'number', defaultValue: 33, min: 2.5, max: 240, step: 0.5, unit: 'W' },
      { key: 'startPct', label: 'Start Charge', type: 'number', defaultValue: 15, min: 0, max: 99, step: 1, unit: '%' },
      { key: 'targetPct', label: 'Target Charge', type: 'number', defaultValue: 100, min: 1, max: 100, step: 1, unit: '%' },
      { key: 'eff', label: 'Efficiency', type: 'number', defaultValue: 80, min: 40, max: 98, step: 1, unit: '%' },
    ],
    exampleInputText: '5000 mAh · 33 W charger · 15% → 100%',
    exampleOutputText: '~58 minutes (16.36 Wh needed)',
    compute(v) {
      const mah = numVal(v, 'mah');
      const volt = numVal(v, 'voltage');
      const watts = numVal(v, 'watts');
      const s = numVal(v, 'startPct');
      const t = numVal(v, 'targetPct');
      const eff = numVal(v, 'eff');
      if ([mah, volt, watts, s, t, eff].some((x) => !Number.isFinite(x)) || mah <= 0 || watts <= 0 || s < 0 || t > 100 || t <= s || eff <= 0) {
        return { error: 'Ensure target % is greater than start % and all power values are positive.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const totalWh = (mah * volt) / 1000;
      const neededWh = totalWh * ((t - s) / 100);
      const effectiveWatts = watts * (eff / 100);
      const taperFactor = t > 85 ? 1.25 : t > 75 ? 1.12 : 1.0;
      const idealHours = neededWh / effectiveWatts;
      const realisticHours = idealHours * taperFactor;
      return {
        primaryLabel: 'Estimated Charge Time',
        primaryValue: formatDuration(realisticHours * 3600),
        primarySub: `Includes trickle slowdown factor (${taperFactor.toFixed(2)}×)`,
        rows: [
          { label: 'Full Battery Energy', value: `${totalWh.toFixed(2)} Wh` },
          { label: 'Energy Needed', value: `${neededWh.toFixed(2)} Wh`, highlight: true },
          { label: 'Effective Delivered Power', value: `${effectiveWatts.toFixed(1)} W` },
          { label: 'Ideal Constant-Speed Time', value: formatDuration(idealHours * 3600) },
        ],
        formulaUsed: 'Time = ((mAh × V / 1000) × Δ%) / (Charger W × Efficiency) × Taper Factor',
        copySummary: `${mah} mAh (${s}%→${t}%) on ${watts}W charger = ~${formatDuration(realisticHours * 3600)}`,
      };
    },
  },

  /* =========================================================================
   * B. LAPTOP TOOLS (7)
   * ========================================================================= */
  {
    slug: 'laptop-screen-size-calculator',
    name: 'Laptop Screen Size Calculator',
    primaryCategory: 'laptop-tools',
    categories: ['laptop-tools', 'hardware-device-tools', 'calculator-tools'],
    iconName: 'Laptop',
    tone: 'bronze',
    deviceTypes: ['Laptop'],
    toolType: 'Calculator',
    shortDescription: 'Find exact laptop screen width, height, area, and PPI for 13.3", 14", 15.6", 16", or 17.3" displays.',
    description:
      'Compare laptop panel dimensions across 16:9, 16:10, and 3:2 aspect ratios. Helpful when checking bag fit, desk setups, and screen sharpness.',
    keywords: ['laptop screen size', '14 inch vs 15.6 inch', '16:10 laptop dimensions', 'display size'],
    recentlyAdded: true,
    formulaNote: 'Width = D × cos(atan(H/W)) · Height = D × sin(atan(H/W))',
    tips: ['A 14-inch 16:10 display provides taller vertical workspace than a 14-inch 16:9 panel.'],
    faqs: [{ question: 'Is screen bezel included?', answer: 'No—calculated measurements cover the active LCD/OLED viewing panel only.' }],
    relatedSlugs: ['laptop-display-resolution-checker', 'ppi-calculator', 'screen-size-calculator'],
    mode: 'schema',
    fields: [
      { key: 'diagonal', label: 'Laptop Diagonal', type: 'number', defaultValue: 15.6, min: 8, max: 32, step: 0.1, unit: 'inches' },
      { key: 'ratio', label: 'Aspect Ratio', type: 'select', defaultValue: '16:9', options: [{ label: '16:9 (Widescreen)', value: '16:9' }, { label: '16:10 (Productivity)', value: '16:10' }, { label: '3:2 (Compact Tall)', value: '3:2' }, { label: '21:9 (Ultrawide)', value: '21:9' }] },
      { key: 'resW', label: 'Resolution Width', type: 'number', defaultValue: 1920, min: 320, max: 15360, step: 1, unit: 'px' },
      { key: 'resH', label: 'Resolution Height', type: 'number', defaultValue: 1080, min: 200, max: 8640, step: 1, unit: 'px' },
    ],
    compute(v) {
      const d = numVal(v, 'diagonal');
      const [rw, rh] = (v.ratio || '16:9').split(':').map(Number);
      const resW = numVal(v, 'resW');
      const resH = numVal(v, 'resH');
      if (!Number.isFinite(d) || d <= 0 || !rw || !rh || !Number.isFinite(resW) || resW <= 0 || !Number.isFinite(resH) || resH <= 0) {
        return { error: 'Enter valid positive numbers for diagonal and resolution.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const dims = calculateScreenMetrics(rw, rh, d);
      const pix = calculateScreenMetrics(resW, resH, d);
      return {
        primaryLabel: 'Active Display Panel Size',
        primaryValue: `${dims.widthInches.toFixed(2)}" × ${dims.heightInches.toFixed(2)}"`,
        primarySub: `${dims.widthCm.toFixed(1)} cm × ${dims.heightCm.toFixed(1)} cm · ${pix.ppi.toFixed(1)} PPI`,
        rows: [
          { label: 'Width × Height (cm)', value: `${dims.widthCm.toFixed(2)} × ${dims.heightCm.toFixed(2)} cm` },
          { label: 'Viewing Area', value: `${dims.areaSqIn.toFixed(1)} in² (${dims.areaSqCm.toFixed(1)} cm²)`, highlight: true },
          { label: 'Pixel Density', value: `${pix.ppi.toFixed(2)} PPI` },
          { label: 'Dot Pitch', value: `${pix.dotPitchMm.toFixed(4)} mm` },
        ],
        formulaUsed: 'Width/Height from diagonal & ratio; PPI = √(W_px² + H_px²) / Diagonal',
        copySummary: `${d}" laptop (${v.ratio}) = ${dims.widthCm.toFixed(1)} × ${dims.heightCm.toFixed(1)} cm, ${pix.ppi.toFixed(1)} PPI`,
      };
    },
  },
  {
    slug: 'laptop-battery-backup-estimator',
    name: 'Laptop Battery Backup Estimator',
    primaryCategory: 'laptop-tools',
    categories: ['laptop-tools', 'battery-tools', 'hardware-device-tools'],
    iconName: 'BatteryCharging',
    tone: 'lavender',
    deviceTypes: ['Laptop'],
    toolType: 'Estimator',
    shortDescription: 'Estimate laptop battery life using Watt-hour (Wh) capacity, battery wear, and average watt draw.',
    description:
      'Calculate expected unplugged laptop runtime based on battery Wh capacity, wear/health %, and workload power draw in Watts.',
    keywords: ['laptop battery life', 'wh calculator', 'battery backup laptop', 'macbook runtime'],
    featured: true,
    recentlyAdded: true,
    formulaNote: 'Hours = (Battery Wh × Health %) ÷ Workload Draw (W)',
    tips: ['Typical web browsing draws 6–12W on ultrabooks, video calls 14–22W, and gaming/rendering 45–110W.'],
    faqs: [{ question: 'Where do I find my laptop Wh rating?', answer: 'Check system battery info (Windows powercfg /batteryreport, macOS System Information, or your laptop spec sheet).' }],
    relatedSlugs: ['laptop-power-consumption-calculator', 'mah-to-wh-converter', 'battery-backup-calculator'],
    mode: 'schema',
    fields: [
      { key: 'wh', label: 'Battery Capacity', type: 'number', defaultValue: 60, min: 10, max: 200, step: 1, unit: 'Wh' },
      { key: 'health', label: 'Battery Health', type: 'number', defaultValue: 90, min: 10, max: 100, step: 1, unit: '%' },
      { key: 'watts', label: 'Average Power Draw', type: 'number', defaultValue: 12, min: 2, max: 250, step: 1, unit: 'W' },
    ],
    compute(v) {
      const wh = numVal(v, 'wh');
      const health = numVal(v, 'health');
      const watts = numVal(v, 'watts');
      if (!Number.isFinite(wh) || wh <= 0 || !Number.isFinite(health) || health <= 0 || health > 100 || !Number.isFinite(watts) || watts <= 0) {
        return { error: 'Enter valid Wh capacity, health (1–100%), and positive wattage.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const usableWh = wh * (health / 100);
      const hrs = usableWh / watts;
      return {
        primaryLabel: 'Estimated Laptop Runtime',
        primaryValue: formatDuration(hrs * 3600),
        primarySub: `${hrs.toFixed(2)} hours unplugged`,
        rows: [
          { label: 'Usable Energy', value: `${usableWh.toFixed(2)} Wh`, highlight: true },
          { label: 'Light Office (8 W)', value: formatDuration((usableWh / 8) * 3600) },
          { label: 'Video Meetings (18 W)', value: formatDuration((usableWh / 18) * 3600) },
          { label: 'Heavy Load (45 W)', value: formatDuration((usableWh / 45) * 3600) },
        ],
        formulaUsed: 'Hours = (Rated Wh × Health%) / Average Draw (W)',
        copySummary: `${wh} Wh @ ${health}% health, ${watts} W draw = ~${formatDuration(hrs * 3600)}`,
      };
    },
  },
  {
    slug: 'laptop-power-consumption-calculator',
    name: 'Laptop Power Consumption Calculator',
    primaryCategory: 'laptop-tools',
    categories: ['laptop-tools', 'battery-tools', 'calculator-tools'],
    iconName: 'Plug',
    tone: 'gold',
    deviceTypes: ['Laptop'],
    toolType: 'Calculator',
    shortDescription: 'Calculate daily, monthly, and yearly kWh energy use and electricity cost for your laptop.',
    description:
      'Estimate how much electricity your laptop consumes based on average power draw (Watts), daily active hours, days per month, and your local tariff per kWh.',
    keywords: ['laptop power consumption', 'laptop electricity cost', 'kwh laptop'],
    recentlyAdded: true,
    formulaNote: 'Daily kWh = (Watts × Hours) ÷ 1000',
    tips: ['Note that your charger rating (e.g., 65W or 100W) is its peak capacity—typical office usage averages much lower.'],
    faqs: [{ question: 'How much electricity does a laptop use per day?', answer: 'A typical laptop drawing 25W for 8 hours uses 0.20 kWh per day.' }],
    relatedSlugs: ['electricity-bill-calculator', 'electricity-consumption-calculator', 'watt-to-kilowatt-converter'],
    mode: 'schema',
    fields: [
      { key: 'watts', label: 'Average Draw', type: 'number', defaultValue: 30, min: 1, max: 400, step: 1, unit: 'W' },
      { key: 'hours', label: 'Hours Used / Day', type: 'number', defaultValue: 8, min: 0.1, max: 24, step: 0.5, unit: 'hrs' },
      { key: 'days', label: 'Days / Month', type: 'number', defaultValue: 30, min: 1, max: 31, step: 1, unit: 'days' },
      { key: 'rate', label: 'Electricity Rate', type: 'number', defaultValue: 0.15, min: 0, max: 1000, step: 0.01, unit: '/kWh' },
    ],
    compute(v, ctx) {
      const w = numVal(v, 'watts');
      const h = numVal(v, 'hours');
      const d = numVal(v, 'days');
      const rate = numVal(v, 'rate');
      if ([w, h, d, rate].some((x) => !Number.isFinite(x) || x < 0) || w <= 0 || h <= 0 || d <= 0) {
        return { error: 'Enter positive watts, hours, days, and a non-negative rate.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const dailyKwh = (w * h) / 1000;
      const monthlyKwh = dailyKwh * d;
      const yearlyKwh = dailyKwh * 365;
      return {
        primaryLabel: 'Monthly Laptop Energy',
        primaryValue: `${monthlyKwh.toFixed(2)} kWh`,
        primarySub: `Est. ${ctx.currencySymbol}${(monthlyKwh * rate).toFixed(2)} / month`,
        rows: [
          { label: 'Daily Consumption', value: `${dailyKwh.toFixed(3)} kWh` },
          { label: 'Yearly Consumption', value: `${yearlyKwh.toFixed(1)} kWh`, highlight: true },
          { label: 'Estimated Monthly Cost', value: `${ctx.currencySymbol}${(monthlyKwh * rate).toFixed(2)}` },
          { label: 'Estimated Yearly Cost', value: `${ctx.currencySymbol}${(yearlyKwh * rate).toFixed(2)}` },
        ],
        formulaUsed: 'kWh = (Watts × Hours) / 1000; Cost = kWh × Rate per kWh',
        copySummary: `${w}W × ${h}h/day = ${monthlyKwh.toFixed(2)} kWh/mo (${ctx.currencySymbol}${(monthlyKwh * rate).toFixed(2)})`,
      };
    },
  },
  {
    slug: 'laptop-storage-calculator',
    name: 'Laptop Storage Calculator',
    primaryCategory: 'laptop-tools',
    categories: ['laptop-tools', 'storage-tools', 'hardware-device-tools'],
    iconName: 'HardDrive',
    tone: 'bronze',
    deviceTypes: ['Laptop'],
    toolType: 'Calculator',
    shortDescription: 'Calculate real usable SSD/HDD capacity in GiB after formatting and operating system reservation.',
    description:
      'See the real usable disk space on a 256 GB, 512 GB, 1 TB, or 2 TB laptop SSD after converting decimal GB to binary GiB and subtracting OS, software, and personal files.',
    keywords: ['laptop storage', 'ssd real capacity', '512gb usable', '1tb formatted size'],
    recentlyAdded: true,
    formulaNote: 'Usable GiB = (Advertised GB × 1000³ ÷ 1024³) − OS − Apps − Files',
    tips: ['Keep at least 10–15% of an SSD free to maintain sustained write performance and wear leveling.'],
    faqs: [{ question: 'Why does a 1 TB SSD show ~931 GiB?', answer: '1 TB equals 1,000,000,000,000 bytes, which equals 931.32 GiB when divided by 1,024³.' }],
    relatedSlugs: ['data-storage-calculator', 'tb-to-gb-converter', 'phone-storage-calculator'],
    mode: 'schema',
    fields: [
      { key: 'driveGb', label: 'Advertised SSD/HDD Size', type: 'select', defaultValue: '512', options: [{ label: '256 GB', value: '256' }, { label: '512 GB', value: '512' }, { label: '1 TB (1000 GB)', value: '1000' }, { label: '2 TB (2000 GB)', value: '2000' }, { label: '4 TB (4000 GB)', value: '4000' }] },
      { key: 'osGb', label: 'OS & Recovery Partition', type: 'number', defaultValue: 45, min: 0, max: 500, step: 5, unit: 'GiB' },
      { key: 'appsGb', label: 'Software & Games', type: 'number', defaultValue: 120, min: 0, max: 3500, step: 5, unit: 'GiB' },
      { key: 'filesGb', label: 'Documents & Media', type: 'number', defaultValue: 80, min: 0, max: 3500, step: 5, unit: 'GiB' },
    ],
    compute(v) {
      const driveGb = numVal(v, 'driveGb');
      const os = numVal(v, 'osGb');
      const apps = numVal(v, 'appsGb');
      const files = numVal(v, 'filesGb');
      if ([driveGb, os, apps, files].some((x) => !Number.isFinite(x) || x < 0)) {
        return { error: 'Enter valid non-negative numbers.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const formatted = (driveGb * 1e9) / 1024 ** 3;
      const used = os + apps + files;
      const free = formatted - used;
      const usedPct = (used / formatted) * 100;
      return {
        primaryLabel: 'Remaining Free Space',
        primaryValue: `${Math.max(0, free).toFixed(1)} GiB`,
        primarySub: `${usedPct.toFixed(1)}% used of ${formatted.toFixed(1)} GiB formatted`,
        rows: [
          { label: 'Formatted Capacity', value: `${formatted.toFixed(2)} GiB` },
          { label: 'Total Used Space', value: `${used.toFixed(1)} GiB` },
          { label: 'Recommended Free Buffer (15%)', value: `${(formatted * 0.15).toFixed(1)} GiB`, highlight: true },
          { label: 'Status', value: free < 0 ? 'Over Capacity!' : free < formatted * 0.15 ? 'Running Low on Free Buffer' : 'Healthy Headroom' },
        ],
        formulaUsed: 'Formatted GiB = (GB × 1000³) / 1024³; Free = Formatted − Used',
        copySummary: `${driveGb} GB drive (${formatted.toFixed(1)} GiB formatted): ${used} GiB used, ${free.toFixed(1)} GiB free`,
      };
    },
  },
  {
    slug: 'laptop-ram-usage-calculator',
    name: 'Laptop RAM Usage Calculator',
    primaryCategory: 'laptop-tools',
    categories: ['laptop-tools', 'system-tools', 'hardware-device-tools'],
    iconName: 'Cpu',
    tone: 'plum',
    deviceTypes: ['Laptop', 'Desktop'],
    toolType: 'Estimator',
    shortDescription: 'Check how much RAM your OS, browser tabs, apps, and games consume and see recommended RAM size.',
    description:
      'Estimate your total memory footprint by entering OS reservation, open browser tabs, productivity/dev apps, and active heavy workloads (like gaming or video editing).',
    keywords: ['ram usage calculator', 'how much ram do i need', 'laptop memory estimator'],
    recentlyAdded: true,
    formulaNote: 'Estimated RAM = OS + (Tabs × ~0.18 GB) + Heavy Apps',
    tips: ['Modern browsers average 100–250 MB per active tab; video calls and IDEs add 1–4 GB each.'],
    faqs: [{ question: 'Should I choose 16 GB or 32 GB RAM?', answer: 'If estimated usage regularly exceeds 75% of 16 GB (12 GB), upgrading to 32 GB prevents sluggish disk swapping.' }],
    relatedSlugs: ['laptop-storage-calculator', 'psu-wattage-estimator', 'timestamp-converter'],
    mode: 'schema',
    fields: [
      { key: 'installedGb', label: 'Installed RAM', type: 'select', defaultValue: '16', options: [{ label: '4 GB', value: '4' }, { label: '8 GB', value: '8' }, { label: '16 GB', value: '16' }, { label: '24 GB', value: '24' }, { label: '32 GB', value: '32' }, { label: '64 GB', value: '64' }] },
      { key: 'osGb', label: 'Operating System Overhead', type: 'number', defaultValue: 3.5, min: 0.5, max: 16, step: 0.5, unit: 'GB' },
      { key: 'tabs', label: 'Open Browser Tabs', type: 'number', defaultValue: 18, min: 0, max: 300, step: 1 },
      { key: 'appsGb', label: 'Office / Dev / Creative Apps', type: 'number', defaultValue: 4.5, min: 0, max: 64, step: 0.5, unit: 'GB' },
      { key: 'heavyGb', label: 'Games / VMs / Editors', type: 'number', defaultValue: 2, min: 0, max: 64, step: 0.5, unit: 'GB' },
    ],
    compute(v) {
      const installed = numVal(v, 'installedGb');
      const os = numVal(v, 'osGb');
      const tabs = numVal(v, 'tabs');
      const apps = numVal(v, 'appsGb');
      const heavy = numVal(v, 'heavyGb');
      if ([installed, os, tabs, apps, heavy].some((x) => !Number.isFinite(x) || x < 0)) {
        return { error: 'Enter valid non-negative RAM values.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const tabsGb = tabs * 0.18;
      const totalUsed = os + tabsGb + apps + heavy;
      const remaining = installed - totalUsed;
      const pct = (totalUsed / installed) * 100;
      const recommendation = totalUsed <= 6 ? '8 GB minimum (16 GB preferred)' : totalUsed <= 12.5 ? '16 GB recommended' : totalUsed <= 24 ? '32 GB recommended' : '64 GB recommended';
      return {
        primaryLabel: 'Estimated RAM Load',
        primaryValue: `${totalUsed.toFixed(1)} GB`,
        primarySub: `${pct.toFixed(0)}% of ${installed} GB installed`,
        rows: [
          { label: 'Browser Tabs Footprint (~180 MB/tab)', value: `${tabsGb.toFixed(2)} GB` },
          { label: 'Remaining Free Memory', value: remaining >= 0 ? `${remaining.toFixed(2)} GB` : `${Math.abs(remaining).toFixed(2)} GB Swap Needed`, highlight: true },
          { label: 'Suggested RAM Capacity', value: recommendation },
        ],
        formulaUsed: 'Used = OS + (Tabs × 0.18 GB) + Apps + Heavy Workloads',
        copySummary: `Estimated RAM used: ${totalUsed.toFixed(1)} GB / ${installed} GB (${pct.toFixed(0)}%) — ${recommendation}`,
      };
    },
  },
  {
    slug: 'laptop-display-resolution-checker',
    name: 'Laptop Display Resolution Checker',
    primaryCategory: 'laptop-tools',
    categories: ['laptop-tools', 'hardware-device-tools'],
    iconName: 'Monitor',
    tone: 'lavender',
    deviceTypes: ['Laptop', 'Desktop'],
    toolType: 'Checker',
    shortDescription: 'Inspect your laptop screen resolution, viewport, scaling DPR, and color depth live.',
    description:
      'View your laptop or monitor native CSS viewport, OS scaling factor (devicePixelRatio), color depth, and refresh-friendly resolution class (HD, Full HD, QHD, 4K).',
    keywords: ['laptop resolution checker', 'what is my screen resolution', 'display test', 'monitor resolution'],
    recentlyAdded: true,
    formulaNote: 'Physical Resolution = Screen Width × DPR × Screen Height × DPR',
    tips: ['If your laptop uses 125% or 150% Windows display scaling, browsers report DPR as 1.25 or 1.5.'],
    faqs: [{ question: 'Is any display data uploaded?', answer: 'No—resolution properties are read locally from your browser window.screen object.' }],
    relatedSlugs: ['phone-screen-resolution-checker', 'laptop-screen-size-calculator', 'ppi-calculator'],
    mode: 'custom',
    exampleInputText: 'Browser window.screen API',
    exampleOutputText: 'Live viewport, physical resolution, aspect ratio, color depth',
  },
  {
    slug: 'laptop-download-time-calculator',
    name: 'Laptop Download Time Calculator',
    primaryCategory: 'laptop-tools',
    categories: ['laptop-tools', 'network-internet-tools', 'calculator-tools'],
    iconName: 'Download',
    tone: 'rose',
    deviceTypes: ['Laptop', 'Desktop'],
    toolType: 'Calculator',
    shortDescription: 'Estimate how long large OS updates, games, or project archives take to download on your laptop.',
    description:
      'Enter file size (MB, GB, or TB) and your Wi-Fi or Ethernet speed (Mbps, Gbps, or MB/s) to get realistic download time including network overhead option.',
    keywords: ['laptop download time', 'game download time', 'file download calculator'],
    recentlyAdded: true,
    formulaNote: 'Time (s) = Total Bytes ÷ (Speed Bytes/s × Overhead Efficiency)',
    tips: ['Real-world Wi-Fi downloads typically achieve 75–90% of advertised ISP speed due to protocol overhead.'],
    faqs: [{ question: 'Why is 100 Mbps equal to 12.5 MB/s?', answer: 'There are 8 bits in 1 byte, so 100 Megabits per second ÷ 8 = 12.5 Megabytes per second.' }],
    relatedSlugs: ['download-time-calculator', 'upload-time-calculator', 'mbps-to-mbs-converter'],
    mode: 'schema',
    fields: [
      { key: 'size', label: 'File / Game Size', type: 'number', defaultValue: 50, min: 0.01, max: 100000, step: 0.5 },
      { key: 'sizeUnit', label: 'Size Unit', type: 'select', defaultValue: 'GB', options: FILE_SIZE_UNIT_OPTIONS },
      { key: 'speed', label: 'Internet Speed', type: 'number', defaultValue: 100, min: 0.1, max: 100000, step: 1 },
      { key: 'speedUnit', label: 'Speed Unit', type: 'select', defaultValue: 'Mbps', options: SPEED_UNIT_OPTIONS },
      { key: 'overhead', label: 'Real-World Efficiency', type: 'number', defaultValue: 85, min: 20, max: 100, step: 5, unit: '%' },
    ],
    compute(v) {
      const size = numVal(v, 'size');
      const speed = numVal(v, 'speed');
      const eff = numVal(v, 'overhead');
      if (!Number.isFinite(size) || size <= 0 || !Number.isFinite(speed) || speed <= 0 || !Number.isFinite(eff) || eff <= 0 || eff > 100) {
        return { error: 'Enter positive file size, speed, and efficiency (1–100%).', rows: [], formulaUsed: '', copySummary: '' };
      }
      const idealSec = calculateTransferTimeSeconds(size, v.sizeUnit as 'GB', speed, v.speedUnit as 'Mbps');
      const realSec = idealSec / (eff / 100);
      return {
        primaryLabel: 'Estimated Download Time',
        primaryValue: formatDuration(realSec),
        primarySub: `At ${eff}% real-world efficiency`,
        rows: [
          { label: 'Theoretical Minimum Time', value: formatDuration(idealSec) },
          { label: 'Effective Throughput', value: `${formatNumber((speed * (eff / 100) * (v.speedUnit.endsWith('bps') ? 1 / 8 : 1)), 2)} MB/s eq.`, highlight: true },
          { label: 'File Size', value: `${size} ${v.sizeUnit}` },
        ],
        formulaUsed: 'Time (s) = Total Bytes / (Effective Bytes per Second)',
        copySummary: `${size} ${v.sizeUnit} at ${speed} ${v.speedUnit} (${eff}% eff.) = ${formatDuration(realSec)}`,
      };
    },
  },

  /* =========================================================================
   * C. CALCULATOR TOOLS (8 unique + PPI & Aspect Ratio shared)
   * ========================================================================= */
  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    primaryCategory: 'calculator-tools',
    categories: ['calculator-tools', 'data-unit-converter-tools'],
    iconName: 'Percent',
    tone: 'rose',
    deviceTypes: ['General', 'Phone', 'Laptop'],
    toolType: 'Calculator',
    shortDescription: 'Solve X% of Y, find what percent X is of Y, and calculate percentage increase or decrease.',
    description:
      'Three-in-one instant percentage calculator covering everyday discounts, marks, growth rates, tax ratios, and numeric differences with clear formulas.',
    keywords: ['percentage calculator', 'percent increase', 'discount calculator', 'what percent of'],
    featured: true,
    popular: true,
    recentlyAdded: true,
    formulaNote: '(X/100)×Y · (X/Y)×100 · ((New − Old)/Old)×100',
    tips: ['Use the Percentage Change tab to check storage savings, price drops, or speed upgrades.'],
    faqs: [{ question: 'What happens if the original value is zero?', answer: 'Percentage change from zero is mathematically undefined and displays a clear validation message.' }],
    relatedSlugs: ['zip-compression-ratio-calculator', 'electricity-bill-calculator'],
    mode: 'custom',
    exampleInputText: '15% of 2,400',
    exampleOutputText: '360',
  },
  {
    slug: 'data-storage-calculator',
    name: 'Data Storage Calculator',
    primaryCategory: 'calculator-tools',
    categories: ['calculator-tools', 'storage-tools', 'data-unit-converter-tools'],
    iconName: 'Database',
    tone: 'gold',
    deviceTypes: ['General', 'Laptop', 'Phone'],
    toolType: 'Calculator',
    shortDescription: 'Compare advertised decimal SI capacity vs true OS binary IEC storage capacity.',
    description:
      'See exact byte counts and convert between advertised manufacturer storage (KB, MB, GB, TB decimal base-1000) and real OS-reported storage (KiB, MiB, GiB, TiB binary base-1024).',
    keywords: ['data storage calculator', 'si vs iec', 'gb vs gib', 'tb vs tib', 'hard drive actual size'],
    popular: true,
    recentlyAdded: true,
    formulaNote: 'SI = 1000ⁿ bytes · IEC Binary = 1024ⁿ bytes',
    tips: ['Every 1 TB (1000 GB) drive reports as ~931.32 GiB in Windows File Explorer.'],
    faqs: [{ question: 'Is decimal or binary more accurate?', answer: 'Both are standardized: SI (1000) is used by drive makers and networks; IEC (1024) is used by memory and many operating systems.' }],
    relatedSlugs: ['storage-unit-converter', 'file-size-converter', 'laptop-storage-calculator'],
    mode: 'schema',
    fields: [
      { key: 'amount', label: 'Capacity Value', type: 'number', defaultValue: 1, min: 0.001, max: 1000000, step: 0.5 },
      { key: 'unit', label: 'Advertised Unit (SI)', type: 'select', defaultValue: 'TB', options: [{ label: 'MB (10⁶ B)', value: 'MB' }, { label: 'GB (10⁹ B)', value: 'GB' }, { label: 'TB (10¹² B)', value: 'TB' }, { label: 'PB (10¹⁵ B)', value: 'PB' }] },
    ],
    compute(v) {
      const amount = numVal(v, 'amount');
      if (!Number.isFinite(amount) || amount <= 0) {
        return { error: 'Enter a positive storage value.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const powers: Record<string, number> = { MB: 2, GB: 3, TB: 4, PB: 5 };
      const p = powers[v.unit] ?? 3;
      const bytes = amount * 1000 ** p;
      const gib = bytes / 1024 ** 3;
      const tib = bytes / 1024 ** 4;
      const mib = bytes / 1024 ** 2;
      const diffPct = ((bytes / 1000 ** p - bytes / 1024 ** p) / (bytes / 1000 ** p)) * 100;
      return {
        primaryLabel: 'Actual OS Binary Capacity',
        primaryValue: p >= 4 ? `${tib.toFixed(3)} TiB` : `${gib.toFixed(2)} GiB`,
        primarySub: `${Math.round(bytes).toLocaleString('en-US')} total bytes`,
        rows: [
          { label: 'Binary MiB (1024²)', value: `${formatNumber(mib, 2)} MiB` },
          { label: 'Binary GiB (1024³)', value: `${formatNumber(gib, 2)} GiB`, highlight: true },
          { label: 'Binary TiB (1024⁴)', value: `${formatNumber(tib, 4)} TiB` },
          { label: 'Displayed Size Difference', value: `${diffPct.toFixed(2)}% smaller label` },
        ],
        formulaUsed: 'Bytes = Value × 1000ⁿ; Binary Units = Bytes / 1024ⁿ',
        copySummary: `${amount} ${v.unit} (SI) = ${gib.toFixed(2)} GiB (${tib.toFixed(3)} TiB)`,
      };
    },
  },
  {
    slug: 'download-time-calculator',
    name: 'Download Time Calculator',
    primaryCategory: 'calculator-tools',
    categories: ['calculator-tools', 'network-internet-tools'],
    iconName: 'Download',
    tone: 'lavender',
    deviceTypes: ['General', 'Laptop', 'Phone'],
    toolType: 'Calculator',
    shortDescription: 'Calculate exact file download time from size and internet speed in Mbps, Gbps, or MB/s.',
    description:
      'Enter any file size and connection download speed to calculate theoretical and practical download durations side by side.',
    keywords: ['download time calculator', 'how long to download', 'internet download speed'],
    featured: true,
    popular: true,
    recentlyAdded: true,
    formulaNote: 'Time = File Size (bits) ÷ Connection Speed (bits/sec)',
    tips: ['Always switch between Mbps (megabits) and MB/s (megabytes) carefully—1 MB/s = 8 Mbps.'],
    faqs: [{ question: 'Why is real download time slower than theoretical?', answer: 'Server throttling, TCP/IP headers, Wi-Fi interference, and disk write speed reduce effective throughput.' }],
    relatedSlugs: ['upload-time-calculator', 'mbps-to-mbs-converter', 'data-transfer-time-calculator'],
    mode: 'schema',
    fields: [
      { key: 'size', label: 'File Size', type: 'number', defaultValue: 10, min: 0.001, max: 1000000, step: 0.5 },
      { key: 'sizeUnit', label: 'File Unit', type: 'select', defaultValue: 'GB', options: FILE_SIZE_UNIT_OPTIONS },
      { key: 'speed', label: 'Download Speed', type: 'number', defaultValue: 50, min: 0.1, max: 100000, step: 1 },
      { key: 'speedUnit', label: 'Speed Unit', type: 'select', defaultValue: 'Mbps', options: SPEED_UNIT_OPTIONS },
    ],
    compute(v) {
      const size = numVal(v, 'size');
      const speed = numVal(v, 'speed');
      if (!Number.isFinite(size) || size <= 0 || !Number.isFinite(speed) || speed <= 0) {
        return { error: 'Enter positive numbers for file size and download speed.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const sec = calculateTransferTimeSeconds(size, v.sizeUnit as 'GB', speed, v.speedUnit as 'Mbps');
      return {
        primaryLabel: 'Theoretical Download Time',
        primaryValue: formatDuration(sec),
        primarySub: `Real-world (~85%): ${formatDuration(sec / 0.85)}`,
        rows: [
          { label: 'Ideal (100% speed)', value: formatDuration(sec), highlight: true },
          { label: 'Typical Wi-Fi (85%)', value: formatDuration(sec / 0.85) },
          { label: 'Congested Network (65%)', value: formatDuration(sec / 0.65) },
          { label: 'Total Seconds', value: `${formatNumber(sec, 2)} s` },
        ],
        formulaUsed: 'Time (s) = Total Bytes / (Speed in Bytes/sec)',
        copySummary: `Download ${size} ${v.sizeUnit} @ ${speed} ${v.speedUnit} = ${formatDuration(sec)} (ideal) / ${formatDuration(sec / 0.85)} (85%)`,
      };
    },
  },
  {
    slug: 'upload-time-calculator',
    name: 'Upload Time Calculator',
    primaryCategory: 'calculator-tools',
    categories: ['calculator-tools', 'network-internet-tools'],
    iconName: 'Upload',
    tone: 'bronze',
    deviceTypes: ['General', 'Laptop', 'Phone'],
    toolType: 'Calculator',
    shortDescription: 'Calculate upload duration for videos, cloud backups, and large files using your upload speed.',
    description:
      'Most internet plans have slower upload speeds than download speeds. Calculate exact upload duration for YouTube videos, Google Drive backups, or FTP transfers.',
    keywords: ['upload time calculator', 'video upload time', 'backup time calculator'],
    recentlyAdded: true,
    formulaNote: 'Time = File Size (bits) ÷ Upload Speed (bits/sec)',
    tips: ['Asymmetric broadband plans often have 5×–20× slower upload speed than download speed.'],
    faqs: [{ question: 'Can I enter MB/s instead of Mbps?', answer: 'Yes—select MB/s from the speed unit dropdown for byte-based speeds.' }],
    relatedSlugs: ['download-time-calculator', 'video-file-size-estimator', 'bandwidth-calculator'],
    mode: 'schema',
    fields: [
      { key: 'size', label: 'Upload File Size', type: 'number', defaultValue: 4, min: 0.001, max: 1000000, step: 0.5 },
      { key: 'sizeUnit', label: 'Size Unit', type: 'select', defaultValue: 'GB', options: FILE_SIZE_UNIT_OPTIONS },
      { key: 'speed', label: 'Upload Speed', type: 'number', defaultValue: 20, min: 0.1, max: 100000, step: 1 },
      { key: 'speedUnit', label: 'Speed Unit', type: 'select', defaultValue: 'Mbps', options: SPEED_UNIT_OPTIONS },
    ],
    compute(v) {
      const size = numVal(v, 'size');
      const speed = numVal(v, 'speed');
      if (!Number.isFinite(size) || size <= 0 || !Number.isFinite(speed) || speed <= 0) {
        return { error: 'Enter positive file size and upload speed.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const sec = calculateTransferTimeSeconds(size, v.sizeUnit as 'GB', speed, v.speedUnit as 'Mbps');
      return {
        primaryLabel: 'Estimated Upload Time',
        primaryValue: formatDuration(sec),
        primarySub: `Real-world (~80%): ${formatDuration(sec / 0.8)}`,
        rows: [
          { label: 'Ideal Upload Time', value: formatDuration(sec), highlight: true },
          { label: 'Typical Cloud Upload (80%)', value: formatDuration(sec / 0.8) },
          { label: 'Total Seconds', value: `${formatNumber(sec, 2)} s` },
        ],
        formulaUsed: 'Time (s) = Total Bytes / (Upload Speed in Bytes/sec)',
        copySummary: `Upload ${size} ${v.sizeUnit} @ ${speed} ${v.speedUnit} = ${formatDuration(sec)}`,
      };
    },
  },
  {
    slug: 'electricity-consumption-calculator',
    name: 'Electricity Consumption Calculator',
    primaryCategory: 'calculator-tools',
    categories: ['calculator-tools', 'battery-tools', 'hardware-device-tools'],
    iconName: 'Zap',
    tone: 'gold',
    deviceTypes: ['General'],
    toolType: 'Calculator',
    shortDescription: 'Calculate kWh energy usage per day, week, month, and year for any electrical appliance.',
    description:
      'Enter device wattage, quantity, daily runtime hours, and optional local tariff rate to measure exact kilowatt-hour (kWh) electricity consumption.',
    keywords: ['electricity consumption', 'kwh calculator', 'appliance energy calculator'],
    recentlyAdded: true,
    formulaNote: 'kWh = (Watts × Quantity × Hours) ÷ 1000',
    tips: ['1 kWh is commonly called 1 "unit" on residential electricity bills.'],
    faqs: [{ question: 'What is a kilowatt-hour (kWh)?', answer: 'It equals using 1,000 Watts of power continuously for 1 hour.' }],
    relatedSlugs: ['electricity-bill-calculator', 'power-consumption-calculator', 'watt-to-kilowatt-converter'],
    mode: 'schema',
    fields: [
      { key: 'watts', label: 'Device Power', type: 'number', defaultValue: 150, min: 0.1, max: 50000, step: 1, unit: 'W' },
      { key: 'qty', label: 'Quantity', type: 'number', defaultValue: 1, min: 1, max: 1000, step: 1 },
      { key: 'hours', label: 'Hours / Day', type: 'number', defaultValue: 6, min: 0.1, max: 24, step: 0.5, unit: 'hrs' },
      { key: 'rate', label: 'Tariff Rate (Optional)', type: 'number', defaultValue: 8, min: 0, max: 500, step: 0.1, unit: '/kWh' },
    ],
    compute(v, ctx) {
      const w = numVal(v, 'watts');
      const q = numVal(v, 'qty');
      const h = numVal(v, 'hours');
      const r = numVal(v, 'rate');
      if ([w, q, h, r].some((x) => !Number.isFinite(x) || x < 0) || w <= 0 || q <= 0 || h <= 0) {
        return { error: 'Enter positive watts, quantity, and hours.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const daily = (w * q * h) / 1000;
      return {
        primaryLabel: 'Monthly Consumption (30 Days)',
        primaryValue: `${(daily * 30).toFixed(2)} kWh`,
        primarySub: `${daily.toFixed(3)} kWh/day · ${ctx.currencySymbol}${(daily * 30 * r).toFixed(2)}/mo`,
        rows: [
          { label: 'Daily Energy', value: `${daily.toFixed(3)} kWh` },
          { label: 'Weekly Energy (7 days)', value: `${(daily * 7).toFixed(2)} kWh` },
          { label: 'Yearly Energy (365 days)', value: `${(daily * 365).toFixed(1)} kWh`, highlight: true },
          { label: 'Yearly Estimated Cost', value: `${ctx.currencySymbol}${(daily * 365 * r).toFixed(2)}` },
        ],
        formulaUsed: 'Daily kWh = (Watts × Qty × Hours) / 1000',
        copySummary: `${q}× ${w}W × ${h}h/day = ${(daily * 30).toFixed(2)} kWh/month`,
      };
    },
  },
  {
    slug: 'power-consumption-calculator',
    name: 'Power Consumption Calculator',
    primaryCategory: 'calculator-tools',
    categories: ['calculator-tools', 'battery-tools', 'hardware-device-tools'],
    iconName: 'Plug',
    tone: 'bronze',
    deviceTypes: ['General'],
    toolType: 'Calculator',
    shortDescription: 'Calculate real power (Watts), apparent power (VA), current (Amps), and kilowatt-hours.',
    description:
      'Compute electrical power (W), apparent power (VA), and current draw (Amps) from voltage, current, and power factor for chargers, PCs, and home electronics.',
    keywords: ['power calculator', 'watts amps volts', 'va calculator', 'power factor'],
    recentlyAdded: true,
    formulaNote: 'W = V × A × PF · VA = V × A',
    tips: ['Resistive heaters have a power factor near 1.0, while switch-mode PC/laptop adapters range from 0.7 to 0.95.'],
    faqs: [{ question: 'What is the difference between Watts and VA?', answer: 'Watts measure real power consumed; VA (Volt-Amps) measures apparent power supplied by a UPS or circuit.' }],
    relatedSlugs: ['ups-backup-calculator', 'watt-to-kilowatt-converter', 'electricity-consumption-calculator'],
    mode: 'schema',
    fields: [
      { key: 'voltage', label: 'Voltage', type: 'number', defaultValue: 230, min: 1, max: 1000, step: 1, unit: 'V' },
      { key: 'amps', label: 'Current', type: 'number', defaultValue: 2.5, min: 0.01, max: 500, step: 0.1, unit: 'A' },
      { key: 'pf', label: 'Power Factor', type: 'number', defaultValue: 0.9, min: 0.1, max: 1, step: 0.05 },
    ],
    compute(v) {
      const volts = numVal(v, 'voltage');
      const amps = numVal(v, 'amps');
      const pf = numVal(v, 'pf');
      if (!Number.isFinite(volts) || volts <= 0 || !Number.isFinite(amps) || amps <= 0 || !Number.isFinite(pf) || pf <= 0 || pf > 1) {
        return { error: 'Enter positive voltage/current and power factor between 0.1 and 1.0.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const va = volts * amps;
      const watts = va * pf;
      return {
        primaryLabel: 'Real Power',
        primaryValue: `${watts.toFixed(2)} W`,
        primarySub: `${(watts / 1000).toFixed(4)} kW`,
        rows: [
          { label: 'Apparent Power (VA)', value: `${va.toFixed(2)} VA`, highlight: true },
          { label: 'Energy per Hour', value: `${(watts / 1000).toFixed(4)} kWh` },
          { label: 'Input Summary', value: `${volts} V × ${amps} A × ${pf} PF` },
        ],
        formulaUsed: 'Watts = Volts × Amps × Power Factor; VA = Volts × Amps',
        copySummary: `${volts}V, ${amps}A, PF ${pf} = ${watts.toFixed(2)} W (${va.toFixed(2)} VA)`,
      };
    },
  },
  {
    slug: 'battery-capacity-calculator',
    name: 'Battery Capacity Calculator',
    primaryCategory: 'calculator-tools',
    categories: ['calculator-tools', 'battery-tools'],
    iconName: 'BatteryCharging',
    tone: 'lavender',
    deviceTypes: ['Phone', 'Laptop', 'General'],
    toolType: 'Calculator',
    shortDescription: 'Calculate total battery energy in Wh, Ah, mAh, and Joules plus realistic powerbank output.',
    description:
      'Convert battery specs into total stored energy (Wh) and real usable USB output after conversion efficiency (helpful for power banks and lithium packs).',
    keywords: ['battery capacity calculator', 'power bank real mah', 'wh mah ah calculator'],
    recentlyAdded: true,
    formulaNote: 'Wh = (mAh × Voltage) ÷ 1000 · Real USB mAh = (Wh × Eff) ÷ 5V × 1000',
    tips: ['A 10,000 mAh power bank (3.7V internal = 37 Wh) delivers roughly 6,000–6,500 mAh at 5V USB output.'],
    faqs: [{ question: 'Why can a 10,000 mAh power bank only charge a 5,000 mAh phone ~1.2–1.3 times?', answer: 'Voltage boost conversion from 3.7V to 5V+ loses ~15–20% as heat.' }],
    relatedSlugs: ['mah-to-wh-converter', 'battery-capacity-converter', 'battery-backup-calculator'],
    mode: 'schema',
    fields: [
      { key: 'mah', label: 'Rated Capacity', type: 'number', defaultValue: 10000, min: 10, max: 1000000, step: 100, unit: 'mAh' },
      { key: 'voltage', label: 'Cell Nominal Voltage', type: 'number', defaultValue: 3.7, min: 1, max: 100, step: 0.1, unit: 'V' },
      { key: 'eff', label: 'Output Efficiency', type: 'number', defaultValue: 85, min: 40, max: 100, step: 1, unit: '%' },
    ],
    compute(v) {
      const mah = numVal(v, 'mah');
      const volt = numVal(v, 'voltage');
      const eff = numVal(v, 'eff');
      if (!Number.isFinite(mah) || mah <= 0 || !Number.isFinite(volt) || volt <= 0 || !Number.isFinite(eff) || eff <= 0 || eff > 100) {
        return { error: 'Enter positive capacity/voltage and efficiency (1–100%).', rows: [], formulaUsed: '', copySummary: '' };
      }
      const ah = mah / 1000;
      const wh = ah * volt;
      const usableWh = wh * (eff / 100);
      const usb5vMah = (usableWh / 5) * 1000;
      return {
        primaryLabel: 'Total Energy Capacity',
        primaryValue: `${wh.toFixed(2)} Wh`,
        primarySub: `${ah.toFixed(2)} Ah @ ${volt} V`,
        rows: [
          { label: 'Usable Energy', value: `${usableWh.toFixed(2)} Wh (${eff}% eff.)`, highlight: true },
          { label: 'Estimated 5V USB Output', value: `${Math.round(usb5vMah).toLocaleString('en-US')} mAh` },
          { label: 'Energy in Joules', value: `${Math.round(wh * 3600).toLocaleString('en-US')} J` },
        ],
        formulaUsed: 'Wh = (mAh × V) / 1000; Usable 5V mAh = (Wh × Eff%) / 5 × 1000',
        copySummary: `${mah} mAh @ ${volt}V = ${wh.toFixed(2)} Wh (${Math.round(usb5vMah)} mAh usable @ 5V)`,
      };
    },
  },
  {
    slug: 'charging-time-calculator',
    name: 'Charging Time Calculator',
    primaryCategory: 'calculator-tools',
    categories: ['calculator-tools', 'battery-tools'],
    iconName: 'Zap',
    tone: 'rose',
    deviceTypes: ['Phone', 'Laptop', 'General'],
    toolType: 'Calculator',
    shortDescription: 'Universal battery charging time calculator using Ah/mAh, charger amps, and efficiency.',
    description:
      'Estimate charge duration for phones, tablets, laptops, e-bikes, or 12V inverter/UPS batteries using capacity (mAh) and net charger output current (mA or A).',
    keywords: ['charging time calculator', 'battery charge hours', 'amps to charge time'],
    recentlyAdded: true,
    formulaNote: 'Charge Time (hrs) = (Battery mAh ÷ Charger mA) × Loss Factor',
    tips: ['Typical lead-acid and Li-ion charging uses a 1.15–1.25× loss factor for heat and taper.'],
    faqs: [{ question: 'What is a safe charging factor?', answer: '1.2 (about 83% efficiency) provides a realistic baseline for most chargers.' }],
    relatedSlugs: ['mobile-charging-time-calculator', 'battery-backup-calculator'],
    mode: 'schema',
    fields: [
      { key: 'mah', label: 'Battery Capacity', type: 'number', defaultValue: 4500, min: 10, max: 5000000, step: 100, unit: 'mAh' },
      { key: 'chargerMa', label: 'Charger Current', type: 'number', defaultValue: 2400, min: 10, max: 200000, step: 100, unit: 'mA' },
      { key: 'factor', label: 'Efficiency Loss Factor', type: 'number', defaultValue: 1.2, min: 1.0, max: 2.0, step: 0.05 },
    ],
    compute(v) {
      const mah = numVal(v, 'mah');
      const ma = numVal(v, 'chargerMa');
      const f = numVal(v, 'factor');
      if (!Number.isFinite(mah) || mah <= 0 || !Number.isFinite(ma) || ma <= 0 || !Number.isFinite(f) || f < 1) {
        return { error: 'Enter positive capacity/current and a loss factor ≥ 1.0.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const idealHrs = mah / ma;
      const realHrs = idealHrs * f;
      return {
        primaryLabel: 'Estimated Full Charge Time',
        primaryValue: formatDuration(realHrs * 3600),
        primarySub: `${realHrs.toFixed(2)} hours with ${f}× loss factor`,
        rows: [
          { label: 'Ideal Time (no loss)', value: formatDuration(idealHrs * 3600) },
          { label: 'Charger Current (Amps)', value: `${(ma / 1000).toFixed(2)} A`, highlight: true },
        ],
        formulaUsed: 'Hours = (Capacity mAh / Charger mA) × Loss Factor',
        copySummary: `${mah} mAh @ ${ma} mA (${f}×) = ~${formatDuration(realHrs * 3600)}`,
      };
    },
  },

  /* =========================================================================
   * D. CONVERTER TOOLS (10)
   * ========================================================================= */
  {
    slug: 'mb-to-gb-converter',
    name: 'MB to GB Converter',
    primaryCategory: 'converter-tools',
    categories: ['converter-tools', 'storage-tools', 'data-unit-converter-tools'],
    iconName: 'ArrowLeftRight',
    tone: 'lavender',
    deviceTypes: ['General'],
    toolType: 'Converter',
    shortDescription: 'Convert Megabytes (MB) to Gigabytes (GB) in both Decimal SI (1000) and Binary IEC (1024).',
    description: 'Accurate MB to GB conversion showing both decimal SI (1 GB = 1,000 MB) and binary IEC (1 GiB = 1,024 MiB) results simultaneously.',
    keywords: ['mb to gb', 'megabytes to gigabytes', 'mb gb converter'],
    popular: true,
    recentlyAdded: true,
    formulaNote: 'Decimal: MB ÷ 1000 · Binary: MiB ÷ 1024',
    tips: ['Network plans and drive boxes usually use 1000; OS file properties often use 1024.'],
    faqs: [{ question: 'How many MB in 1 GB?', answer: '1,000 MB in decimal (SI), or 1,024 MiB in binary (IEC).' }],
    relatedSlugs: ['gb-to-mb-converter', 'kb-to-mb-converter', 'storage-unit-converter'],
    mode: 'schema',
    fields: [{ key: 'mb', label: 'Megabytes (MB)', type: 'number', defaultValue: 2500, min: 0, max: 1e12, step: 1, unit: 'MB' }],
    compute(v) {
      const mb = numVal(v, 'mb');
      if (!Number.isFinite(mb) || mb < 0) return { error: 'Enter a non-negative number of MB.', rows: [], formulaUsed: '', copySummary: '' };
      return {
        primaryLabel: 'Decimal (SI)',
        primaryValue: `${formatNumber(mb / 1000, 6)} GB`,
        primarySub: `Binary (IEC): ${formatNumber(mb / 1024, 6)} GiB`,
        rows: [
          { label: 'Gigabytes (base 1000)', value: `${formatNumber(mb / 1000, 6)} GB`, highlight: true },
          { label: 'Gibibytes (base 1024)', value: `${formatNumber(mb / 1024, 6)} GiB` },
          { label: 'Bytes (SI)', value: `${formatNumber(mb * 1e6, 0)} B` },
        ],
        formulaUsed: 'GB = MB / 1000; GiB = MiB / 1024',
        copySummary: `${mb} MB = ${formatNumber(mb / 1000, 6)} GB (SI) | ${formatNumber(mb / 1024, 6)} GiB (Binary)`,
      };
    },
  },
  {
    slug: 'gb-to-mb-converter',
    name: 'GB to MB Converter',
    primaryCategory: 'converter-tools',
    categories: ['converter-tools', 'storage-tools', 'data-unit-converter-tools'],
    iconName: 'ArrowLeftRight',
    tone: 'bronze',
    deviceTypes: ['General'],
    toolType: 'Converter',
    shortDescription: 'Convert Gigabytes (GB) to Megabytes (MB) with Decimal SI and Binary IEC precision.',
    description: 'Instantly convert any Gigabyte value into Megabytes (base 1000), Mebibytes (base 1024), Kilobytes, and Bytes.',
    keywords: ['gb to mb', 'gigabytes to megabytes', 'gb mb converter'],
    recentlyAdded: true,
    formulaNote: 'Decimal: GB × 1000 · Binary: GiB × 1024',
    tips: ['Quickly check how many MB of mobile data remain in your GB allowance.'],
    faqs: [{ question: 'How many MB is 5 GB?', answer: '5,000 MB in decimal (SI) or 5,120 MiB in binary (IEC).' }],
    relatedSlugs: ['mb-to-gb-converter', 'tb-to-gb-converter', 'storage-unit-converter'],
    mode: 'schema',
    fields: [{ key: 'gb', label: 'Gigabytes (GB)', type: 'number', defaultValue: 5, min: 0, max: 1e9, step: 0.1, unit: 'GB' }],
    compute(v) {
      const gb = numVal(v, 'gb');
      if (!Number.isFinite(gb) || gb < 0) return { error: 'Enter a non-negative number of GB.', rows: [], formulaUsed: '', copySummary: '' };
      return {
        primaryLabel: 'Decimal (SI)',
        primaryValue: `${formatNumber(gb * 1000, 4)} MB`,
        primarySub: `Binary (IEC): ${formatNumber(gb * 1024, 4)} MiB`,
        rows: [
          { label: 'Megabytes (base 1000)', value: `${formatNumber(gb * 1000, 4)} MB`, highlight: true },
          { label: 'Mebibytes (base 1024)', value: `${formatNumber(gb * 1024, 4)} MiB` },
          { label: 'Kilobytes (SI)', value: `${formatNumber(gb * 1e6, 0)} KB` },
        ],
        formulaUsed: 'MB = GB × 1000; MiB = GiB × 1024',
        copySummary: `${gb} GB = ${formatNumber(gb * 1000, 4)} MB (SI) | ${formatNumber(gb * 1024, 4)} MiB (Binary)`,
      };
    },
  },
  {
    slug: 'kb-to-mb-converter',
    name: 'KB to MB Converter',
    primaryCategory: 'converter-tools',
    categories: ['converter-tools', 'storage-tools', 'data-unit-converter-tools'],
    iconName: 'ArrowLeftRight',
    tone: 'rose',
    deviceTypes: ['General'],
    toolType: 'Converter',
    shortDescription: 'Convert Kilobytes (KB) to Megabytes (MB) and Mebibytes (MiB) for uploads and file limits.',
    description: 'Check whether documents, signatures, or photos meet portal upload size limits by converting KB to MB accurately.',
    keywords: ['kb to mb', 'kilobytes to megabytes', 'photo size converter'],
    recentlyAdded: true,
    formulaNote: 'Decimal: KB ÷ 1000 · Binary: KiB ÷ 1024',
    tips: ['For example, a 500 KB image is 0.5 MB (decimal) or ~0.488 MiB (binary).'],
    faqs: [{ question: 'Is 100 KB less than 1 MB?', answer: 'Yes—100 KB equals 0.1 MB (10% of a megabyte).' }],
    relatedSlugs: ['mb-to-gb-converter', 'file-size-converter', 'image-size-calculator'],
    mode: 'schema',
    fields: [{ key: 'kb', label: 'Kilobytes (KB)', type: 'number', defaultValue: 500, min: 0, max: 1e15, step: 10, unit: 'KB' }],
    compute(v) {
      const kb = numVal(v, 'kb');
      if (!Number.isFinite(kb) || kb < 0) return { error: 'Enter a non-negative number of KB.', rows: [], formulaUsed: '', copySummary: '' };
      return {
        primaryLabel: 'Decimal (SI)',
        primaryValue: `${formatNumber(kb / 1000, 6)} MB`,
        primarySub: `Binary (IEC): ${formatNumber(kb / 1024, 6)} MiB`,
        rows: [
          { label: 'Megabytes (base 1000)', value: `${formatNumber(kb / 1000, 6)} MB`, highlight: true },
          { label: 'Mebibytes (base 1024)', value: `${formatNumber(kb / 1024, 6)} MiB` },
          { label: 'Bytes (SI)', value: `${formatNumber(kb * 1000, 0)} B` },
        ],
        formulaUsed: 'MB = KB / 1000; MiB = KiB / 1024',
        copySummary: `${kb} KB = ${formatNumber(kb / 1000, 6)} MB (SI) | ${formatNumber(kb / 1024, 6)} MiB (Binary)`,
      };
    },
  },
  {
    slug: 'tb-to-gb-converter',
    name: 'TB to GB Converter',
    primaryCategory: 'converter-tools',
    categories: ['converter-tools', 'storage-tools', 'data-unit-converter-tools'],
    iconName: 'ArrowLeftRight',
    tone: 'plum',
    deviceTypes: ['General', 'Laptop'],
    toolType: 'Converter',
    shortDescription: 'Convert Terabytes (TB) to Gigabytes (GB) and binary Gibibytes (GiB) instantly.',
    description: 'Translate external HDD, SSD, and cloud backup sizes from TB into GB, GiB, and MB.',
    keywords: ['tb to gb', 'terabytes to gigabytes', '1tb in gb'],
    recentlyAdded: true,
    formulaNote: 'Decimal: TB × 1000 · Binary: TiB × 1024',
    tips: ['1 TB decimal equals ~931.32 GiB binary when formatted in most operating systems.'],
    faqs: [{ question: 'How many GB are in 2 TB?', answer: '2,000 GB in decimal (SI), or 2,048 GiB for 2 TiB binary.' }],
    relatedSlugs: ['gb-to-mb-converter', 'data-storage-calculator', 'storage-unit-converter'],
    mode: 'schema',
    fields: [{ key: 'tb', label: 'Terabytes (TB)', type: 'number', defaultValue: 2, min: 0, max: 1e6, step: 0.25, unit: 'TB' }],
    compute(v) {
      const tb = numVal(v, 'tb');
      if (!Number.isFinite(tb) || tb < 0) return { error: 'Enter a non-negative number of TB.', rows: [], formulaUsed: '', copySummary: '' };
      return {
        primaryLabel: 'Decimal (SI)',
        primaryValue: `${formatNumber(tb * 1000, 4)} GB`,
        primarySub: `Binary OS GiB equivalent: ${formatNumber((tb * 1e12) / 1024 ** 3, 2)} GiB`,
        rows: [
          { label: 'Gigabytes (SI base 1000)', value: `${formatNumber(tb * 1000, 4)} GB`, highlight: true },
          { label: 'Gibibytes (from TiB × 1024)', value: `${formatNumber(tb * 1024, 4)} GiB` },
          { label: 'Megabytes (SI)', value: `${formatNumber(tb * 1e6, 0)} MB` },
        ],
        formulaUsed: 'GB = TB × 1000; OS GiB = (TB × 10¹²) / 1024³',
        copySummary: `${tb} TB = ${formatNumber(tb * 1000, 4)} GB (SI) | ${formatNumber((tb * 1e12) / 1024 ** 3, 2)} GiB OS`,
      };
    },
  },
  {
    slug: 'mbps-to-mbs-converter',
    name: 'Mbps to MB/s Converter',
    primaryCategory: 'converter-tools',
    categories: ['converter-tools', 'network-internet-tools', 'data-unit-converter-tools'],
    iconName: 'Gauge',
    tone: 'gold',
    deviceTypes: ['Network', 'General'],
    toolType: 'Converter',
    shortDescription: 'Convert internet speed from Megabits per second (Mbps) to Megabytes per second (MB/s).',
    description: 'Translate ISP broadband or 5G speed test numbers (Mbps) into the actual file download rate shown by browsers (MB/s).',
    keywords: ['mbps to mb/s', 'megabits to megabytes', 'internet speed converter'],
    featured: true,
    popular: true,
    recentlyAdded: true,
    formulaNote: 'MB/s = Mbps ÷ 8 (since 1 Byte = 8 bits)',
    tips: ['A 100 Mbps fiber connection downloads at up to 12.5 MB/s theoretically.'],
    faqs: [{ question: 'Why is MB/s 8× smaller than Mbps?', answer: 'Lowercase "b" means bits; uppercase "B" means bytes, and there are 8 bits in every byte.' }],
    relatedSlugs: ['mbs-to-mbps-converter', 'download-time-calculator', 'internet-speed-calculator'],
    mode: 'schema',
    fields: [{ key: 'mbps', label: 'Speed in Mbps', type: 'number', defaultValue: 100, min: 0, max: 1e7, step: 1, unit: 'Mbps' }],
    compute(v) {
      const mbps = numVal(v, 'mbps');
      if (!Number.isFinite(mbps) || mbps < 0) return { error: 'Enter a non-negative Mbps value.', rows: [], formulaUsed: '', copySummary: '' };
      const mbs = mbps / 8;
      return {
        primaryLabel: 'Actual Download Rate',
        primaryValue: `${formatNumber(mbs, 4)} MB/s`,
        primarySub: `${formatNumber(mbs * 1000, 1)} KB/s`,
        rows: [
          { label: 'Megabytes / sec (Decimal)', value: `${formatNumber(mbs, 4)} MB/s`, highlight: true },
          { label: 'Mebibytes / sec (Binary)', value: `${formatNumber((mbps * 1e6) / 8 / 1024 ** 2, 4)} MiB/s` },
          { label: 'Data per Minute', value: `${formatNumber(mbs * 60, 2)} MB/min` },
          { label: 'Data per Hour', value: `${formatNumber((mbs * 3600) / 1000, 2)} GB/hr` },
        ],
        formulaUsed: 'MB/s = Mbps ÷ 8',
        copySummary: `${mbps} Mbps = ${formatNumber(mbs, 4)} MB/s`,
      };
    },
  },
  {
    slug: 'mbs-to-mbps-converter',
    name: 'MB/s to Mbps Converter',
    primaryCategory: 'converter-tools',
    categories: ['converter-tools', 'network-internet-tools', 'data-unit-converter-tools'],
    iconName: 'Gauge',
    tone: 'lavender',
    deviceTypes: ['Network', 'General'],
    toolType: 'Converter',
    shortDescription: 'Convert file transfer rate from MB/s into Megabits per second (Mbps) and Gbps.',
    description: 'Multiply browser or file-copy transfer rates (MB/s) into standard ISP network bandwidth units (Mbps / Gbps).',
    keywords: ['mb/s to mbps', 'megabytes to megabits', 'transfer speed converter'],
    recentlyAdded: true,
    formulaNote: 'Mbps = MB/s × 8',
    tips: ['If Steam or Chrome downloads at 25 MB/s, your line is delivering ~200 Mbps.'],
    faqs: [{ question: 'How many Mbps is 10 MB/s?', answer: '10 MB/s × 8 = 80 Mbps.' }],
    relatedSlugs: ['mbps-to-mbs-converter', 'download-time-calculator', 'bandwidth-calculator'],
    mode: 'schema',
    fields: [{ key: 'mbs', label: 'Speed in MB/s', type: 'number', defaultValue: 12.5, min: 0, max: 1e6, step: 0.5, unit: 'MB/s' }],
    compute(v) {
      const mbs = numVal(v, 'mbs');
      if (!Number.isFinite(mbs) || mbs < 0) return { error: 'Enter a non-negative MB/s value.', rows: [], formulaUsed: '', copySummary: '' };
      const mbps = mbs * 8;
      return {
        primaryLabel: 'Equivalent Bandwidth',
        primaryValue: `${formatNumber(mbps, 4)} Mbps`,
        primarySub: `${formatNumber(mbps / 1000, 6)} Gbps`,
        rows: [
          { label: 'Megabits / sec (Mbps)', value: `${formatNumber(mbps, 4)} Mbps`, highlight: true },
          { label: 'Gigabits / sec (Gbps)', value: `${formatNumber(mbps / 1000, 6)} Gbps` },
          { label: 'Kilobits / sec (Kbps)', value: `${formatNumber(mbps * 1000, 1)} Kbps` },
        ],
        formulaUsed: 'Mbps = MB/s × 8',
        copySummary: `${mbs} MB/s = ${formatNumber(mbps, 4)} Mbps (${formatNumber(mbps / 1000, 4)} Gbps)`,
      };
    },
  },
  {
    slug: 'watt-to-kilowatt-converter',
    name: 'Watt to Kilowatt Converter',
    primaryCategory: 'converter-tools',
    categories: ['converter-tools', 'battery-tools', 'data-unit-converter-tools'],
    iconName: 'Zap',
    tone: 'bronze',
    deviceTypes: ['General'],
    toolType: 'Converter',
    shortDescription: 'Convert power between Watts (W), Kilowatts (kW), Megawatts (MW), and Horsepower (HP).',
    description: 'Simple electrical power converter turning Watts into Kilowatts and common mechanical/electrical units.',
    keywords: ['watt to kw', 'watts to kilowatts', 'power unit converter', 'hp to watt'],
    recentlyAdded: true,
    formulaNote: 'kW = W ÷ 1000 · HP (mech) ≈ W ÷ 745.7',
    tips: ['1 kW running for 1 hour consumes 1 kWh (1 billing unit) of electricity.'],
    faqs: [{ question: 'How many watts equal 1.5 kW?', answer: '1.5 kW × 1,000 = 1,500 Watts.' }],
    relatedSlugs: ['electricity-consumption-calculator', 'power-consumption-calculator'],
    mode: 'schema',
    fields: [{ key: 'watts', label: 'Power in Watts (W)', type: 'number', defaultValue: 1500, min: 0, max: 1e12, step: 10, unit: 'W' }],
    compute(v) {
      const w = numVal(v, 'watts');
      if (!Number.isFinite(w) || w < 0) return { error: 'Enter a non-negative wattage.', rows: [], formulaUsed: '', copySummary: '' };
      return {
        primaryLabel: 'Kilowatts (kW)',
        primaryValue: `${formatNumber(w / 1000, 6)} kW`,
        primarySub: `${formatNumber(w / 745.699872, 4)} HP (mechanical)`,
        rows: [
          { label: 'Milliwatts (mW)', value: `${formatNumber(w * 1000, 2)} mW` },
          { label: 'Kilowatts (kW)', value: `${formatNumber(w / 1000, 6)} kW`, highlight: true },
          { label: 'Megawatts (MW)', value: `${formatNumber(w / 1e6, 6)} MW` },
          { label: 'BTU/hr (approx)', value: `${formatNumber(w * 3.41214, 2)} BTU/hr` },
        ],
        formulaUsed: 'kW = W ÷ 1000; HP = W ÷ 745.6999',
        copySummary: `${w} W = ${formatNumber(w / 1000, 6)} kW`,
      };
    },
  },
  {
    slug: 'mah-to-wh-converter',
    name: 'mAh to Wh Converter',
    primaryCategory: 'converter-tools',
    categories: ['converter-tools', 'battery-tools', 'data-unit-converter-tools'],
    iconName: 'BatteryCharging',
    tone: 'rose',
    deviceTypes: ['Phone', 'Laptop', 'General'],
    toolType: 'Converter',
    shortDescription: 'Convert milliamp-hours (mAh) to Watt-hours (Wh) using battery voltage accurately.',
    description: 'Essential for airline carry-on battery checks (100 Wh limit) and comparing smartphone, power bank, and laptop battery capacities fairly.',
    keywords: ['mah to wh', 'power bank wh', 'airline battery limit', 'milliamp hour to watt hour'],
    popular: true,
    recentlyAdded: true,
    formulaNote: 'Wh = (mAh × Voltage) ÷ 1000',
    tips: ['Typical power banks and phone batteries use 3.7 V or 3.85 V nominal cell voltage. Most airlines allow power banks under 100 Wh in carry-on bags.'],
    faqs: [{ question: 'Is a 20,000 mAh power bank under 100 Wh?', answer: 'At 3.7 V nominal, 20,000 mAh equals 74 Wh, which is well under 100 Wh.' }],
    relatedSlugs: ['battery-capacity-converter', 'battery-capacity-calculator', 'mobile-battery-backup-estimator'],
    mode: 'schema',
    fields: [
      { key: 'mah', label: 'Capacity (mAh)', type: 'number', defaultValue: 20000, min: 1, max: 1e7, step: 100, unit: 'mAh' },
      { key: 'voltage', label: 'Battery Voltage (V)', type: 'number', defaultValue: 3.7, min: 0.5, max: 200, step: 0.05, unit: 'V' },
    ],
    compute(v) {
      const mah = numVal(v, 'mah');
      const volt = numVal(v, 'voltage');
      if (!Number.isFinite(mah) || mah <= 0 || !Number.isFinite(volt) || volt <= 0) {
        return { error: 'Enter positive mAh and voltage values.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const wh = (mah * volt) / 1000;
      return {
        primaryLabel: 'Watt-hours (Wh)',
        primaryValue: `${wh.toFixed(2)} Wh`,
        primarySub: wh <= 100 ? 'Within typical 100 Wh carry-on guideline' : 'Exceeds 100 Wh — check airline approval',
        rows: [
          { label: 'Amp-hours (Ah)', value: `${(mah / 1000).toFixed(3)} Ah` },
          { label: 'Watt-hours (Wh)', value: `${wh.toFixed(2)} Wh`, highlight: true },
          { label: 'Joules (J)', value: `${Math.round(wh * 3600).toLocaleString('en-US')} J` },
        ],
        formulaUsed: 'Wh = (mAh × V) / 1000',
        copySummary: `${mah} mAh @ ${volt}V = ${wh.toFixed(2)} Wh`,
      };
    },
  },
  {
    slug: 'celsius-to-fahrenheit-converter',
    name: 'Celsius to Fahrenheit Converter',
    primaryCategory: 'converter-tools',
    categories: ['converter-tools', 'data-unit-converter-tools'],
    iconName: 'Thermometer',
    tone: 'gold',
    deviceTypes: ['General'],
    toolType: 'Converter',
    shortDescription: 'Convert temperature between Celsius (°C), Fahrenheit (°F), and Kelvin (K) bidirectionally.',
    description: 'Check CPU/GPU thermal specs, weather readings, and scientific values across °C, °F, and K. Respects your selected country default unit.',
    keywords: ['celsius to fahrenheit', 'c to f', 'temperature converter', 'kelvin converter'],
    recentlyAdded: true,
    formulaNote: '°F = (°C × 9/5) + 32 · K = °C + 273.15',
    tips: ['Desktop CPUs safely idle around 30–45°C (86–113°F) and typically run 65–85°C under load.'],
    faqs: [{ question: 'At what temperature are °C and °F equal?', answer: '−40°C is exactly equal to −40°F.' }],
    relatedSlugs: ['binary-to-decimal-converter', 'watt-to-kilowatt-converter'],
    mode: 'schema',
    fields: [
      { key: 'temp', label: 'Temperature Value', type: 'number', defaultValue: 37, min: -273.15, max: 100000, step: 0.1 },
      { key: 'fromUnit', label: 'Input Scale', type: 'select', defaultValue: 'C', options: [{ label: 'Celsius (°C)', value: 'C' }, { label: 'Fahrenheit (°F)', value: 'F' }, { label: 'Kelvin (K)', value: 'K' }] },
    ],
    compute(v) {
      const t = numVal(v, 'temp');
      if (!Number.isFinite(t)) return { error: 'Enter a valid numeric temperature.', rows: [], formulaUsed: '', copySummary: '' };
      let c = t;
      if (v.fromUnit === 'F') c = ((t - 32) * 5) / 9;
      if (v.fromUnit === 'K') c = t - 273.15;
      if (c < -273.15) return { error: 'Temperature cannot be below absolute zero (−273.15°C / 0 K).', rows: [], formulaUsed: '', copySummary: '' };
      const f = (c * 9) / 5 + 32;
      const k = c + 273.15;
      const primary = v.fromUnit === 'F' ? `${c.toFixed(2)} °C` : `${f.toFixed(2)} °F`;
      return {
        primaryLabel: v.fromUnit === 'F' ? 'Celsius (°C)' : 'Fahrenheit (°F)',
        primaryValue: primary,
        primarySub: `Kelvin: ${k.toFixed(2)} K`,
        rows: [
          { label: 'Celsius (°C)', value: `${c.toFixed(2)} °C`, highlight: v.fromUnit !== 'C' },
          { label: 'Fahrenheit (°F)', value: `${f.toFixed(2)} °F`, highlight: v.fromUnit === 'C' },
          { label: 'Kelvin (K)', value: `${k.toFixed(2)} K` },
        ],
        formulaUsed: '°F = (°C × 9/5) + 32; °C = (°F − 32) × 5/9; K = °C + 273.15',
        copySummary: `${t}°${v.fromUnit} = ${c.toFixed(2)}°C | ${f.toFixed(2)}°F | ${k.toFixed(2)} K`,
      };
    },
  },
  {
    slug: 'binary-to-decimal-converter',
    name: 'Binary to Decimal Converter',
    primaryCategory: 'converter-tools',
    categories: ['converter-tools', 'data-unit-converter-tools', 'text-code-tools', 'system-tools'],
    iconName: 'Binary',
    tone: 'plum',
    deviceTypes: ['General', 'Network'],
    toolType: 'Converter',
    shortDescription: 'Convert between Binary (base-2), Decimal (base-10), Hexadecimal (base-16), and Octal (base-8).',
    description: 'Interactive radix converter supporting arbitrarily large integers (via BigInt) across binary, decimal, hex, and octal number systems.',
    keywords: ['binary to decimal', 'hex converter', 'octal', 'base 2 to base 10', 'radix converter'],
    popular: true,
    recentlyAdded: true,
    formulaNote: 'Value = Σ (digitᵢ × baseⁱ)',
    tips: ['Select Decimal, Binary, Hex, or Octal as your input base and see all four representations simultaneously.'],
    faqs: [{ question: 'Does it support large 64-bit numbers?', answer: 'Yes—it uses native JavaScript BigInt arithmetic so precision is never lost.' }],
    relatedSlugs: ['subnet-calculator', 'ip-address-info-tool'],
    mode: 'custom',
    exampleInputText: 'Binary: 10110110',
    exampleOutputText: 'Decimal: 182 · Hex: 0xB6 · Octal: 266',
  },

  /* =========================================================================
   * E. STORAGE & FILE TOOLS (6)
   * ========================================================================= */
  {
    slug: 'file-size-converter',
    name: 'File Size Converter',
    primaryCategory: 'storage-tools',
    categories: ['storage-tools', 'file-document-tools', 'converter-tools', 'data-unit-converter-tools'],
    iconName: 'FileArchive',
    tone: 'bronze',
    deviceTypes: ['General'],
    toolType: 'Converter',
    shortDescription: 'Convert any file size across Bytes, KB, MB, GB, TB, and PB (Decimal SI & Binary IEC).',
    description: 'Enter any value and unit to view its exact equivalent across every common file size scale in both base-1000 and base-1024 systems.',
    keywords: ['file size converter', 'bytes to mb', 'kb gb tb converter'],
    recentlyAdded: true,
    formulaNote: 'SI: ×1000 per step · IEC: ×1024 per step',
    tips: ['Switch between SI (Decimal) and IEC (Binary) to match network tools or operating system properties.'],
    faqs: [{ question: 'What is the difference between KB and KiB?', answer: 'KB is 1,000 bytes (SI); KiB is 1,024 bytes (IEC binary).' }],
    relatedSlugs: ['storage-unit-converter', 'zip-compression-ratio-calculator', 'data-storage-calculator'],
    mode: 'schema',
    fields: [
      { key: 'val', label: 'File Size', type: 'number', defaultValue: 256, min: 0, max: 1e15, step: 1 },
      { key: 'unit', label: 'Unit', type: 'select', defaultValue: 'MB', options: STORAGE_UNIT_OPTIONS },
      { key: 'base', label: 'Standard', type: 'select', defaultValue: '1000', options: [{ label: 'Decimal SI (1000)', value: '1000' }, { label: 'Binary IEC (1024)', value: '1024' }] },
    ],
    compute(v) {
      const val = numVal(v, 'val');
      const base = Number(v.base) === 1024 ? 1024 : 1000;
      if (!Number.isFinite(val) || val < 0) return { error: 'Enter a non-negative file size.', rows: [], formulaUsed: '', copySummary: '' };
      const idxMap: Record<string, number> = { B: 0, KB: 1, MB: 2, GB: 3, TB: 4, PB: 5 };
      const bytes = val * base ** (idxMap[v.unit] ?? 2);
      const lbl = base === 1024 ? ['B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB'] : ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
      return {
        primaryLabel: 'Bytes',
        primaryValue: `${formatNumber(bytes, 0)} B`,
        primarySub: `Using base-${base} (${base === 1024 ? 'IEC Binary' : 'SI Decimal'})`,
        rows: lbl.map((name, i) => ({
          label: name,
          value: `${formatNumber(bytes / base ** i, i === 0 ? 0 : 6)} ${name}`,
          highlight: name === lbl[idxMap[v.unit] ?? 2],
        })),
        formulaUsed: `Unit[k] = Bytes ÷ ${base}ᵏ`,
        copySummary: `${val} ${v.unit} (base ${base}) = ${formatNumber(bytes / base ** 3, 6)} ${lbl[3]}`,
      };
    },
  },
  {
    slug: 'storage-unit-converter',
    name: 'Storage Unit Converter',
    primaryCategory: 'storage-tools',
    categories: ['storage-tools', 'converter-tools', 'data-unit-converter-tools'],
    iconName: 'HardDrive',
    tone: 'gold',
    deviceTypes: ['General'],
    toolType: 'Converter',
    shortDescription: 'Convert digital storage units including bits, bytes, kilobits, megabytes, gigabytes, and petabytes.',
    description: 'Comprehensive storage unit translator comparing bits, bytes, kilobytes, megabytes, gigabytes, terabytes, and petabytes side by side.',
    keywords: ['storage unit converter', 'bits to bytes', 'kb mb gb tb pb'],
    recentlyAdded: true,
    formulaNote: '1 Byte = 8 bits · SI step = 1000',
    tips: ['Select "Bits (b)" to translate bit counts into disk bytes quickly.'],
    faqs: [{ question: 'How many bytes are in 1024 bits?', answer: '1024 ÷ 8 = 128 bytes.' }],
    relatedSlugs: ['file-size-converter', 'data-storage-calculator', 'mb-to-gb-converter'],
    mode: 'schema',
    fields: [
      { key: 'val', label: 'Value', type: 'number', defaultValue: 512, min: 0, max: 1e15, step: 1 },
      { key: 'unit', label: 'Input Unit', type: 'select', defaultValue: 'GB', options: [{ label: 'Bits (b)', value: 'bit' }, ...STORAGE_UNIT_OPTIONS] },
    ],
    compute(v) {
      const val = numVal(v, 'val');
      if (!Number.isFinite(val) || val < 0) return { error: 'Enter a non-negative value.', rows: [], formulaUsed: '', copySummary: '' };
      const map: Record<string, number> = { bit: 0.125, B: 1, KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12, PB: 1e15 };
      const bytes = val * (map[v.unit] ?? 1e9);
      return {
        primaryLabel: 'Equivalent Bytes',
        primaryValue: `${formatNumber(bytes, 0)} B`,
        primarySub: `${formatNumber(bytes * 8, 0)} bits`,
        rows: [
          { label: 'Megabytes (MB)', value: `${formatNumber(bytes / 1e6, 4)} MB` },
          { label: 'Gigabytes (GB)', value: `${formatNumber(bytes / 1e9, 6)} GB`, highlight: true },
          { label: 'Gibibytes (GiB)', value: `${formatNumber(bytes / 1024 ** 3, 6)} GiB` },
          { label: 'Terabytes (TB)', value: `${formatNumber(bytes / 1e12, 6)} TB` },
        ],
        formulaUsed: 'Bytes = Value × Scale; 1 Byte = 8 bits',
        copySummary: `${val} ${v.unit} = ${formatNumber(bytes / 1e9, 6)} GB (${formatNumber(bytes / 1024 ** 3, 6)} GiB)`,
      };
    },
  },
  {
    slug: 'image-size-calculator',
    name: 'Image Size Calculator',
    primaryCategory: 'storage-tools',
    categories: ['storage-tools', 'image-media-tools', 'file-document-tools'],
    iconName: 'Image',
    tone: 'rose',
    deviceTypes: ['General', 'Phone', 'Laptop'],
    toolType: 'Estimator',
    shortDescription: 'Estimate uncompressed RAW/BMP size and typical JPEG, PNG, and WebP file sizes from resolution.',
    description:
      'Enter pixel width, height, and color depth to calculate exact uncompressed raster size alongside typical compressed estimates for JPEG, PNG, and WebP.',
    keywords: ['image size calculator', 'photo file size', 'uncompressed image bytes', 'jpeg vs png'],
    recentlyAdded: true,
    formulaNote: 'Uncompressed Bytes = Width × Height × (Bit Depth ÷ 8)',
    tips: ['Typical photo compression reduces 24-bit RGB images by roughly 85–92% in JPEG or WebP.'],
    faqs: [{ question: 'Why do actual JPEG sizes vary?', answer: 'Smooth skies compress far smaller than detailed foliage or noisy night photos.' }],
    relatedSlugs: ['video-file-size-estimator', 'audio-file-size-estimator', 'aspect-ratio-calculator'],
    mode: 'schema',
    fields: [
      { key: 'width', label: 'Image Width', type: 'number', defaultValue: 4000, min: 1, max: 65536, step: 1, unit: 'px' },
      { key: 'height', label: 'Image Height', type: 'number', defaultValue: 3000, min: 1, max: 65536, step: 1, unit: 'px' },
      { key: 'bpp', label: 'Color Bit Depth', type: 'select', defaultValue: '24', options: [{ label: '8-bit Grayscale', value: '8' }, { label: '24-bit RGB', value: '24' }, { label: '32-bit RGBA', value: '32' }, { label: '48-bit RAW/HDR', value: '48' }] },
    ],
    compute(v) {
      const w = numVal(v, 'width');
      const h = numVal(v, 'height');
      const bpp = numVal(v, 'bpp');
      if (!Number.isFinite(w) || w <= 0 || !Number.isFinite(h) || h <= 0) {
        return { error: 'Enter positive pixel dimensions.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const rawBytes = w * h * (bpp / 8);
      const rawMb = rawBytes / 1e6;
      return {
        primaryLabel: 'Uncompressed Raster Size',
        primaryValue: `${rawMb.toFixed(2)} MB`,
        primarySub: `${((w * h) / 1e6).toFixed(2)} Megapixels (${w}×${h})`,
        rows: [
          { label: 'Est. JPEG (High ~10:1)', value: `${(rawMb / 10).toFixed(2)} MB`, highlight: true },
          { label: 'Est. WebP (~13:1)', value: `${(rawMb / 13).toFixed(2)} MB` },
          { label: 'Est. PNG Lossless (~3:1)', value: `${(rawMb / 3).toFixed(2)} MB` },
          { label: 'Raw Size (Binary MiB)', value: `${(rawBytes / 1024 ** 2).toFixed(2)} MiB` },
        ],
        formulaUsed: 'Raw Bytes = W × H × (Bits per Pixel / 8)',
        copySummary: `${w}×${h} (${bpp}-bit) = ${rawMb.toFixed(2)} MB raw | ~${(rawMb / 10).toFixed(2)} MB JPEG`,
      };
    },
  },
  {
    slug: 'video-file-size-estimator',
    name: 'Video File Size Estimator',
    primaryCategory: 'storage-tools',
    categories: ['storage-tools', 'image-media-tools', 'file-document-tools'],
    iconName: 'Video',
    tone: 'plum',
    deviceTypes: ['General', 'Phone', 'Laptop'],
    toolType: 'Estimator',
    shortDescription: 'Estimate recorded or exported video file sizes from video bitrate, audio bitrate, and duration.',
    description: 'Plan SD cards, camera storage, and cloud uploads by calculating exact size from video + audio bitrates over minutes or hours.',
    keywords: ['video file size', 'bitrate calculator', '4k video size per minute'],
    recentlyAdded: true,
    formulaNote: 'Bytes = ((Video Mbps + Audio Mbps) × 1,000,000 ÷ 8) × Seconds',
    tips: ['Typical 1080p 30fps uses 8–16 Mbps; 4K 30fps typically uses 35–60 Mbps on phones and cameras.'],
    faqs: [{ question: 'Does frame rate affect size directly?', answer: 'Higher frame rates usually require higher bitrates, which scale file size linearly.' }],
    relatedSlugs: ['audio-file-size-estimator', 'upload-time-calculator', 'image-size-calculator'],
    mode: 'schema',
    fields: [
      { key: 'minutes', label: 'Duration', type: 'number', defaultValue: 15, min: 0.1, max: 10000, step: 0.5, unit: 'min' },
      { key: 'videoMbps', label: 'Video Bitrate', type: 'number', defaultValue: 20, min: 0.2, max: 2000, step: 1, unit: 'Mbps' },
      { key: 'audioKbps', label: 'Audio Bitrate', type: 'number', defaultValue: 192, min: 0, max: 10000, step: 32, unit: 'Kbps' },
    ],
    compute(v) {
      const min = numVal(v, 'minutes');
      const vMbps = numVal(v, 'videoMbps');
      const aKbps = numVal(v, 'audioKbps');
      if (!Number.isFinite(min) || min <= 0 || !Number.isFinite(vMbps) || vMbps <= 0 || !Number.isFinite(aKbps) || aKbps < 0) {
        return { error: 'Enter positive duration/video bitrate and non-negative audio bitrate.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const totalMbps = vMbps + aKbps / 1000;
      const bytes = (totalMbps * 1e6 * (min * 60)) / 8;
      const gb = bytes / 1e9;
      return {
        primaryLabel: 'Estimated Video Size',
        primaryValue: gb >= 1 ? `${gb.toFixed(2)} GB` : `${(bytes / 1e6).toFixed(1)} MB`,
        primarySub: `${totalMbps.toFixed(2)} Mbps combined bitrate`,
        rows: [
          { label: 'Size per Minute', value: `${((totalMbps * 1e6 * 60) / 8 / 1e6).toFixed(1)} MB/min` },
          { label: 'Size per Hour', value: `${((totalMbps * 1e6 * 3600) / 8 / 1e9).toFixed(2)} GB/hr`, highlight: true },
          { label: 'Binary Size (GiB)', value: `${(bytes / 1024 ** 3).toFixed(2)} GiB` },
        ],
        formulaUsed: 'Bytes = ((Video Mbps + Audio Mbps) × 10⁶ / 8) × Duration (s)',
        copySummary: `${min} min @ ${totalMbps.toFixed(2)} Mbps = ${gb.toFixed(2)} GB`,
      };
    },
  },
  {
    slug: 'audio-file-size-estimator',
    name: 'Audio File Size Estimator',
    primaryCategory: 'storage-tools',
    categories: ['storage-tools', 'image-media-tools', 'file-document-tools'],
    iconName: 'Music',
    tone: 'lavender',
    deviceTypes: ['General', 'Phone'],
    toolType: 'Estimator',
    shortDescription: 'Calculate MP3, AAC, WAV, or FLAC audio file sizes from bitrate and playback duration.',
    description: 'Estimate podcast, music, or voice recording file sizes accurately for compressed bitrates (64–320 Kbps) or uncompressed CD-quality WAV (1,411 Kbps).',
    keywords: ['audio file size', 'mp3 size calculator', 'podcast size', 'wav file size'],
    recentlyAdded: true,
    formulaNote: 'Bytes = (Bitrate Kbps × 1000 ÷ 8) × Duration (s)',
    tips: ['Stereo CD-quality WAV (44.1 kHz, 16-bit) equals 1,411.2 Kbps (~10.58 MB per minute).'],
    faqs: [{ question: 'How large is a 1-hour 128 Kbps podcast?', answer: 'Approximately 57.6 MB.' }],
    relatedSlugs: ['video-file-size-estimator', 'file-size-converter'],
    mode: 'schema',
    fields: [
      { key: 'minutes', label: 'Audio Duration', type: 'number', defaultValue: 60, min: 0.1, max: 10000, step: 1, unit: 'min' },
      { key: 'kbps', label: 'Audio Bitrate', type: 'select', defaultValue: '192', options: [{ label: '64 Kbps (Voice/Mono)', value: '64' }, { label: '128 Kbps (Standard MP3)', value: '128' }, { label: '192 Kbps (High MP3/AAC)', value: '192' }, { label: '320 Kbps (Max MP3)', value: '320' }, { label: '900 Kbps (Typical FLAC)', value: '900' }, { label: '1411 Kbps (CD WAV)', value: '1411.2' }] },
    ],
    compute(v) {
      const min = numVal(v, 'minutes');
      const kbps = numVal(v, 'kbps');
      if (!Number.isFinite(min) || min <= 0 || !Number.isFinite(kbps) || kbps <= 0) {
        return { error: 'Enter a positive duration.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const bytes = (kbps * 1000 * min * 60) / 8;
      const mb = bytes / 1e6;
      return {
        primaryLabel: 'Estimated Audio Size',
        primaryValue: mb >= 1000 ? `${(mb / 1000).toFixed(2)} GB` : `${mb.toFixed(2)} MB`,
        primarySub: `${kbps} Kbps for ${min} min`,
        rows: [
          { label: 'MB per Minute', value: `${((kbps * 1000 * 60) / 8 / 1e6).toFixed(2)} MB/min`, highlight: true },
          { label: 'Binary MiB', value: `${(bytes / 1024 ** 2).toFixed(2)} MiB` },
        ],
        formulaUsed: 'Bytes = (Kbps × 1000 / 8) × Duration (s)',
        copySummary: `${min} min @ ${kbps} Kbps = ${mb.toFixed(2)} MB`,
      };
    },
  },
  {
    slug: 'zip-compression-ratio-calculator',
    name: 'ZIP Compression Ratio Calculator',
    primaryCategory: 'storage-tools',
    categories: ['storage-tools', 'file-document-tools', 'calculator-tools'],
    iconName: 'FileArchive',
    tone: 'gold',
    deviceTypes: ['General', 'Laptop'],
    toolType: 'Calculator',
    shortDescription: 'Measure compression ratio, space saved in MB/%, and archive efficiency for ZIP or GZIP files.',
    description: 'Compare original vs compressed archive sizes to calculate exact reduction percentage, compression ratio (e.g., 3.2:1), and total bytes saved.',
    keywords: ['zip compression ratio', 'space saved calculator', 'archive ratio'],
    recentlyAdded: true,
    formulaNote: 'Ratio = Original ÷ Compressed · Space Saved % = (1 − Compressed ÷ Original) × 100',
    tips: ['Plain text, logs, and code often compress 60–85%, whereas JPEG/MP4 files are already compressed.'],
    faqs: [{ question: 'What does a 2.5:1 ratio mean?', answer: 'The original file is 2.5 times larger than the compressed archive (60% space saved).' }],
    relatedSlugs: ['file-size-converter', 'percentage-calculator'],
    mode: 'schema',
    fields: [
      { key: 'original', label: 'Original Size', type: 'number', defaultValue: 500, min: 0.001, max: 1e12, step: 1, unit: 'MB' },
      { key: 'compressed', label: 'Compressed Size', type: 'number', defaultValue: 175, min: 0.001, max: 1e12, step: 1, unit: 'MB' },
    ],
    compute(v) {
      const o = numVal(v, 'original');
      const c = numVal(v, 'compressed');
      if (!Number.isFinite(o) || o <= 0 || !Number.isFinite(c) || c <= 0) {
        return { error: 'Enter positive values for original and compressed sizes.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const ratio = o / c;
      const saved = o - c;
      const savedPct = (saved / o) * 100;
      return {
        primaryLabel: 'Space Saved',
        primaryValue: `${savedPct.toFixed(1)}%`,
        primarySub: `Compression ratio ${ratio.toFixed(2)}:1`,
        rows: [
          { label: 'Bytes / Size Difference', value: `${saved >= 0 ? saved.toFixed(2) : `+${Math.abs(saved).toFixed(2)}`} MB ${saved >= 0 ? 'saved' : 'larger'}`, highlight: true },
          { label: 'Compressed % of Original', value: `${((c / o) * 100).toFixed(1)}%` },
        ],
        formulaUsed: 'Ratio = Original / Compressed; Savings % = ((Original − Compressed) / Original) × 100',
        copySummary: `${o} MB → ${c} MB = ${ratio.toFixed(2)}:1 (${savedPct.toFixed(1)}% saved)`,
      };
    },
  },

  /* =========================================================================
   * F. NETWORK & INTERNET TOOLS (7)
   * ========================================================================= */
  {
    slug: 'internet-speed-calculator',
    name: 'Internet Speed Calculator',
    primaryCategory: 'network-internet-tools',
    categories: ['network-internet-tools', 'calculator-tools'],
    iconName: 'Gauge',
    tone: 'lavender',
    deviceTypes: ['Network', 'Laptop', 'Phone'],
    toolType: 'Calculator',
    shortDescription: 'Calculate your true download speed (Mbps and MB/s) from a file size and elapsed time.',
    description: 'Measured how long a file took to download? Enter its size and duration to calculate actual throughput in Mbps, Gbps, MB/s, and KB/s.',
    keywords: ['internet speed calculator', 'calculate mbps from time', 'effective bandwidth'],
    recentlyAdded: true,
    formulaNote: 'Mbps = (File Size Bytes × 8) ÷ Seconds ÷ 1,000,000',
    tips: ['Testing with a real large file download gives accurate end-to-end throughput beyond synthetic speed tests.'],
    faqs: [{ question: 'Does this run a live speed test?', answer: 'No—it calculates your exact real-world speed from a known file size and transfer time.' }],
    relatedSlugs: ['download-time-calculator', 'mbps-to-mbs-converter', 'bandwidth-calculator'],
    mode: 'schema',
    fields: [
      { key: 'size', label: 'Transferred Size', type: 'number', defaultValue: 1, min: 0.001, max: 100000, step: 0.1 },
      { key: 'unit', label: 'Unit', type: 'select', defaultValue: 'GB', options: FILE_SIZE_UNIT_OPTIONS },
      { key: 'seconds', label: 'Time Taken', type: 'number', defaultValue: 80, min: 0.1, max: 1e7, step: 1, unit: 'sec' },
    ],
    compute(v) {
      const s = numVal(v, 'size');
      const sec = numVal(v, 'seconds');
      if (!Number.isFinite(s) || s <= 0 || !Number.isFinite(sec) || sec <= 0) {
        return { error: 'Enter positive file size and transfer time.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const mult: Record<string, number> = { KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12 };
      const bps = (s * (mult[v.unit] ?? 1e9) * 8) / sec;
      const mbps = bps / 1e6;
      return {
        primaryLabel: 'Effective Speed',
        primaryValue: `${formatNumber(mbps, 2)} Mbps`,
        primarySub: `${formatNumber(mbps / 8, 2)} MB/s`,
        rows: [
          { label: 'Megabytes / sec', value: `${formatNumber(mbps / 8, 3)} MB/s`, highlight: true },
          { label: 'Gigabits / sec', value: `${formatNumber(mbps / 1000, 5)} Gbps` },
          { label: 'Kilobytes / sec', value: `${formatNumber((mbps / 8) * 1000, 1)} KB/s` },
        ],
        formulaUsed: 'Mbps = (Bytes × 8) / Seconds / 1,000,000',
        copySummary: `${s} ${v.unit} in ${sec}s = ${formatNumber(mbps, 2)} Mbps (${formatNumber(mbps / 8, 2)} MB/s)`,
      };
    },
  },
  {
    slug: 'ping-converter',
    name: 'Ping Calculator / Converter',
    primaryCategory: 'network-internet-tools',
    categories: ['network-internet-tools', 'converter-tools'],
    iconName: 'Wifi',
    tone: 'bronze',
    deviceTypes: ['Network', 'General'],
    toolType: 'Converter',
    shortDescription: 'Convert latency ping times between ms, seconds, and µs with one-way delay & frame impact.',
    description: 'Translate round-trip ping latency (RTT) across milliseconds, microseconds, and seconds, and inspect approximate one-way delay and frames elapsed at 60/120 Hz.',
    keywords: ['ping converter', 'ms to seconds', 'latency calculator', 'rtt'],
    recentlyAdded: true,
    formulaNote: 'One-Way ≈ RTT ÷ 2 · Frames = RTT ÷ (1000 ÷ FPS)',
    tips: ['Under 30 ms feels snappy for gaming; 30–60 ms is great for general web and video calls.'],
    faqs: [{ question: 'Is one-way delay always half of ping?', answer: 'It is an approximation assuming symmetric upload and download routing paths.' }],
    relatedSlugs: ['wifi-signal-converter', 'internet-speed-calculator'],
    mode: 'schema',
    fields: [{ key: 'ms', label: 'Round-Trip Ping (RTT)', type: 'number', defaultValue: 32, min: 0.001, max: 100000, step: 1, unit: 'ms' }],
    compute(v) {
      const ms = numVal(v, 'ms');
      if (!Number.isFinite(ms) || ms <= 0) return { error: 'Enter a positive ping value in ms.', rows: [], formulaUsed: '', copySummary: '' };
      const quality = ms <= 20 ? 'Excellent (Ultra-Low Latency)' : ms <= 50 ? 'Good (Gaming & Calls Smooth)' : ms <= 100 ? 'Moderate (Slight Delay)' : 'High Latency';
      return {
        primaryLabel: 'Latency Rating',
        primaryValue: quality.split(' ')[0],
        primarySub: `${ms} ms RTT · ~${(ms / 2).toFixed(2)} ms one-way`,
        rows: [
          { label: 'Microseconds (µs)', value: `${formatNumber(ms * 1000, 0)} µs` },
          { label: 'Seconds (s)', value: `${formatNumber(ms / 1000, 6)} s` },
          { label: 'Frames Elapsed @ 60 FPS', value: `${(ms / (1000 / 60)).toFixed(2)} frames`, highlight: true },
          { label: 'Frames Elapsed @ 120 FPS', value: `${(ms / (1000 / 120)).toFixed(2)} frames` },
        ],
        formulaUsed: 's = ms / 1000; µs = ms × 1000; Frames = ms / (1000 / FPS)',
        copySummary: `Ping ${ms} ms = ${(ms / 1000).toFixed(4)} s | ${(ms * 1000).toFixed(0)} µs (${quality})`,
      };
    },
  },
  {
    slug: 'bandwidth-calculator',
    name: 'Bandwidth Calculator',
    primaryCategory: 'network-internet-tools',
    categories: ['network-internet-tools', 'calculator-tools'],
    iconName: 'Network',
    tone: 'plum',
    deviceTypes: ['Network', 'General'],
    toolType: 'Calculator',
    shortDescription: 'Calculate total network bandwidth needed for concurrent users and monthly traffic volume.',
    description: 'Plan office Wi-Fi, live streams, or website hosting capacity from concurrent users, per-user bitrate, and active hours per month.',
    keywords: ['bandwidth calculator', 'website bandwidth', 'concurrent users mbps', 'monthly traffic'],
    recentlyAdded: true,
    formulaNote: 'Peak Mbps = Users × Mbps/User · Monthly GB = (Avg Mbps × 10⁶ / 8) × Sec / 10⁹',
    tips: ['Add 25–30% headroom above your peak estimate for traffic spikes and protocol overhead.'],
    faqs: [{ question: 'How much bandwidth does a 1080p stream need?', answer: 'Typically 5–8 Mbps per concurrent viewer.' }],
    relatedSlugs: ['data-transfer-time-calculator', 'mbps-to-mbs-converter', 'subnet-calculator'],
    mode: 'schema',
    fields: [
      { key: 'users', label: 'Concurrent Users', type: 'number', defaultValue: 25, min: 1, max: 1000000, step: 1 },
      { key: 'perUserMbps', label: 'Speed per User', type: 'number', defaultValue: 5, min: 0.05, max: 1000, step: 0.5, unit: 'Mbps' },
      { key: 'hoursDay', label: 'Active Hours / Day', type: 'number', defaultValue: 6, min: 0.5, max: 24, step: 0.5, unit: 'hrs' },
    ],
    compute(v) {
      const users = numVal(v, 'users');
      const perUser = numVal(v, 'perUserMbps');
      const hrs = numVal(v, 'hoursDay');
      if (!Number.isFinite(users) || users <= 0 || !Number.isFinite(perUser) || perUser <= 0 || !Number.isFinite(hrs) || hrs <= 0) {
        return { error: 'Enter positive numbers for users, speed per user, and hours.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const peakMbps = users * perUser;
      const monthlyGb = ((peakMbps * 1e6) / 8) * (hrs * 3600 * 30) / 1e9;
      return {
        primaryLabel: 'Peak Bandwidth Required',
        primaryValue: `${formatNumber(peakMbps, 1)} Mbps`,
        primarySub: `Recommended w/ 25% buffer: ${formatNumber(peakMbps * 1.25, 1)} Mbps`,
        rows: [
          { label: 'Peak Throughput (MB/s)', value: `${formatNumber(peakMbps / 8, 2)} MB/s` },
          { label: 'Est. Monthly Traffic (30 days)', value: monthlyGb >= 1000 ? `${(monthlyGb / 1000).toFixed(2)} TB` : `${monthlyGb.toFixed(1)} GB`, highlight: true },
        ],
        formulaUsed: 'Peak Mbps = Users × Speed; Monthly GB = (Peak Mbps × 10⁶ / 8 × Sec) / 10⁹',
        copySummary: `${users} users × ${perUser} Mbps = ${peakMbps} Mbps peak (~${(monthlyGb / 1000).toFixed(2)} TB/mo)`,
      };
    },
  },
  {
    slug: 'data-transfer-time-calculator',
    name: 'Data Transfer Time Calculator',
    primaryCategory: 'network-internet-tools',
    categories: ['network-internet-tools', 'storage-tools', 'calculator-tools'],
    iconName: 'ArrowLeftRight',
    tone: 'gold',
    deviceTypes: ['Network', 'Laptop', 'General'],
    toolType: 'Calculator',
    shortDescription: 'Compare transfer times across USB 3.0, Gigabit LAN, Wi-Fi 6, or custom speeds.',
    description: 'Calculate exact transfer duration for large backups or media libraries across local cables, USB drives, or cloud connections.',
    keywords: ['data transfer time', 'usb 3 transfer speed', 'gigabit lan time'],
    recentlyAdded: true,
    formulaNote: 'Time = Total Bytes ÷ Interface Effective Speed (Bytes/s)',
    tips: ['Select a common preset or enter your measured drive/network speed directly.'],
    faqs: [{ question: 'Why is real USB/LAN slower than max spec?', answer: 'Filesystem metadata, small files, and controller limits reduce real throughput below peak ratings.' }],
    relatedSlugs: ['download-time-calculator', 'upload-time-calculator', 'file-size-converter'],
    mode: 'schema',
    fields: [
      { key: 'size', label: 'Data Size', type: 'number', defaultValue: 100, min: 0.01, max: 100000, step: 1 },
      { key: 'sizeUnit', label: 'Unit', type: 'select', defaultValue: 'GB', options: FILE_SIZE_UNIT_OPTIONS },
      { key: 'speed', label: 'Transfer Rate', type: 'number', defaultValue: 1000, min: 0.1, max: 100000, step: 10 },
      { key: 'speedUnit', label: 'Speed Unit', type: 'select', defaultValue: 'Mbps', options: SPEED_UNIT_OPTIONS },
    ],
    compute(v) {
      const size = numVal(v, 'size');
      const speed = numVal(v, 'speed');
      if (!Number.isFinite(size) || size <= 0 || !Number.isFinite(speed) || speed <= 0) {
        return { error: 'Enter positive data size and transfer rate.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const sec = calculateTransferTimeSeconds(size, v.sizeUnit as 'GB', speed, v.speedUnit as 'Mbps');
      return {
        primaryLabel: 'Transfer Duration',
        primaryValue: formatDuration(sec),
        primarySub: `Real-world (~80%): ${formatDuration(sec / 0.8)}`,
        rows: [
          { label: 'Ideal Time', value: formatDuration(sec), highlight: true },
          { label: 'Practical Time (80%)', value: formatDuration(sec / 0.8) },
          { label: 'Total Seconds', value: `${formatNumber(sec, 2)} s` },
        ],
        formulaUsed: 'Time (s) = Total Bytes / Transfer Bytes per Second',
        copySummary: `Transfer ${size} ${v.sizeUnit} @ ${speed} ${v.speedUnit} = ${formatDuration(sec)}`,
      };
    },
  },
  {
    slug: 'ip-address-info-tool',
    name: 'IP Address Information Tool',
    primaryCategory: 'network-internet-tools',
    categories: ['network-internet-tools', 'system-tools', 'security-privacy-tools'],
    iconName: 'Globe',
    tone: 'rose',
    deviceTypes: ['Network'],
    toolType: 'Checker',
    shortDescription: 'Inspect any manually entered IPv4 or IPv6 address offline (scope, RFC class, binary, hex).',
    description:
      'Validate and parse IPv4 or IPv6 addresses locally in your browser. Identifies Private (RFC 1918), Loopback, Link-Local, CG-NAT, Multicast, and Documentation ranges—plus binary, hex, and 32-bit decimal output. No external GeoIP API is called.',
    keywords: ['ip address info', 'ipv4 parser', 'ipv6 expander', 'private vs public ip'],
    recentlyAdded: true,
    formulaNote: 'Offline RFC 1918 / 1122 / 3927 / 6598 / 4193 inspection (no live GeoIP API)',
    tips: ['This tool operates 100% offline—no IP addresses are sent to external servers or GeoIP services.'],
    faqs: [{ question: 'Why is city/ISP geolocation not shown?', answer: 'Geolocation requires an external paid GeoIP API. To remain private and accurate without fake data, this tool performs genuine offline RFC and binary analysis only.' }],
    relatedSlugs: ['subnet-calculator', 'binary-to-decimal-converter'],
    mode: 'custom',
    exampleInputText: '192.168.1.10',
    exampleOutputText: 'IPv4 · Class C · Private Network (RFC 1918) · Hex: 0xC0A8010A',
  },
  {
    slug: 'subnet-calculator',
    name: 'Subnet Calculator',
    primaryCategory: 'network-internet-tools',
    categories: ['network-internet-tools', 'system-tools'],
    iconName: 'Network',
    tone: 'lavender',
    deviceTypes: ['Network'],
    toolType: 'Calculator',
    shortDescription: 'Compute IPv4 CIDR network address, broadcast, subnet mask, wildcard, and usable host range.',
    description:
      'Full IPv4 CIDR subnetting calculator showing network address, broadcast address, first/last usable host IP, total & usable hosts, class, and binary masks.',
    keywords: ['subnet calculator', 'cidr calculator', 'ipv4 mask', 'usable hosts', 'network address'],
    featured: true,
    popular: true,
    recentlyAdded: true,
    formulaNote: 'Network = IP & Mask · Broadcast = Network | (~Mask) · Usable = 2^(32−CIDR) − 2',
    tips: ['Supports /0 through /32 including special RFC 3021 /31 point-to-point links and /32 host routes.'],
    faqs: [{ question: 'How many usable hosts are in a /24 subnet?', answer: '2⁸ − 2 = 254 usable host addresses (256 total including network and broadcast).' }],
    relatedSlugs: ['ip-address-info-tool', 'binary-to-decimal-converter', 'bandwidth-calculator'],
    mode: 'custom',
    exampleInputText: '192.168.1.10 / 24',
    exampleOutputText: 'Network: 192.168.1.0 · Mask: 255.255.255.0 · Usable: 254 hosts',
  },
  {
    slug: 'wifi-signal-converter',
    name: 'Wi-Fi Signal Unit Converter',
    primaryCategory: 'network-internet-tools',
    categories: ['network-internet-tools', 'converter-tools'],
    iconName: 'Wifi',
    tone: 'gold',
    deviceTypes: ['Network', 'Phone', 'Laptop'],
    toolType: 'Converter',
    shortDescription: 'Convert Wi-Fi signal strength between dBm, milliwatts (mW), and approximate quality rating.',
    description: 'Translate negative dBm Wi-Fi RSSI readings into milliwatts (mW) and practical signal quality benchmarks.',
    keywords: ['wifi signal converter', 'dbm to mw', 'rssi quality', 'wifi strength'],
    recentlyAdded: true,
    formulaNote: 'mW = 10^(dBm ÷ 10) · dBm = 10 × log10(mW)',
    tips: ['A signal of −50 dBm is very strong; −70 dBm is acceptable for browsing; below −80 dBm often drops connections.'],
    faqs: [{ question: 'Why are Wi-Fi dBm values negative?', answer: 'Received Wi-Fi signals are much weaker than 1 milliwatt (0 dBm), so logarithmic values are negative.' }],
    relatedSlugs: ['ping-converter', 'bandwidth-calculator'],
    mode: 'schema',
    fields: [{ key: 'dbm', label: 'Signal Strength (dBm)', type: 'number', defaultValue: -62, min: -120, max: 50, step: 1, unit: 'dBm' }],
    compute(v) {
      const dbm = numVal(v, 'dbm');
      if (!Number.isFinite(dbm) || dbm < -120 || dbm > 50) return { error: 'Enter a valid dBm value between −120 and +50.', rows: [], formulaUsed: '', copySummary: '' };
      const mw = 10 ** (dbm / 10);
      const qualityPct = Math.max(0, Math.min(100, Math.round(2 * (dbm + 100))));
      const label = dbm >= -50 ? 'Excellent' : dbm >= -60 ? 'Very Good' : dbm >= -70 ? 'Good / Reliable' : dbm >= -80 ? 'Weak / Unstable' : 'Poor / Edge of Range';
      return {
        primaryLabel: 'Signal Power (mW)',
        primaryValue: `${formatNumber(mw, 8)} mW`,
        primarySub: `${label} (~${qualityPct}% approx quality)`,
        rows: [
          { label: 'Watts (W)', value: `${formatNumber(mw / 1000, 10)} W` },
          { label: 'Approx Quality Index', value: `${qualityPct}% — ${label}`, highlight: true },
        ],
        formulaUsed: 'mW = 10^(dBm / 10)',
        copySummary: `${dbm} dBm = ${formatNumber(mw, 8)} mW (${label})`,
      };
    },
  },

  /* =========================================================================
   * G. BATTERY & POWER TOOLS (6)
   * ========================================================================= */
  {
    slug: 'battery-backup-calculator',
    name: 'Battery Backup Calculator',
    primaryCategory: 'battery-tools',
    categories: ['battery-tools', 'calculator-tools'],
    iconName: 'BatteryCharging',
    tone: 'bronze',
    deviceTypes: ['General'],
    toolType: 'Calculator',
    shortDescription: 'Estimate inverter or DC battery bank backup runtime from Ah, Voltage, DoD %, and Load Watts.',
    description: 'Calculate realistic backup duration for home inverters, solar battery banks, or portable power stations with Depth of Discharge (DoD) and inverter efficiency.',
    keywords: ['battery backup calculator', 'inverter backup time', 'ah battery runtime'],
    popular: true,
    recentlyAdded: true,
    formulaNote: 'Hours = (Ah × Voltage × DoD % × Efficiency %) ÷ Load Watts',
    tips: ['Lead-acid batteries are typically rated for 50% DoD; LiFePO4 lithium packs support 80–90% DoD.'],
    faqs: [{ question: 'What is Depth of Discharge (DoD)?', answer: 'It is the percentage of battery capacity you safely use before recharging to preserve cycle life.' }],
    relatedSlugs: ['ups-backup-calculator', 'battery-capacity-converter', 'electricity-bill-calculator'],
    mode: 'schema',
    fields: [
      { key: 'ah', label: 'Battery Capacity', type: 'number', defaultValue: 150, min: 1, max: 10000, step: 5, unit: 'Ah' },
      { key: 'voltage', label: 'Battery Voltage', type: 'select', defaultValue: '12', options: [{ label: '12 V (Single)', value: '12' }, { label: '24 V (Dual Series)', value: '24' }, { label: '48 V (Bank)', value: '48' }] },
      { key: 'loadW', label: 'Connected Load', type: 'number', defaultValue: 300, min: 1, max: 50000, step: 10, unit: 'W' },
      { key: 'eff', label: 'Inverter Efficiency', type: 'number', defaultValue: 85, min: 40, max: 98, step: 1, unit: '%' },
      { key: 'dod', label: 'Usable DoD', type: 'number', defaultValue: 80, min: 20, max: 100, step: 5, unit: '%' },
    ],
    compute(v) {
      const ah = numVal(v, 'ah');
      const volt = numVal(v, 'voltage');
      const load = numVal(v, 'loadW');
      const eff = numVal(v, 'eff');
      const dod = numVal(v, 'dod');
      if ([ah, volt, load, eff, dod].some((x) => !Number.isFinite(x) || x <= 0) || eff > 100 || dod > 100) {
        return { error: 'Enter valid positive numbers (efficiency & DoD up to 100%).', rows: [], formulaUsed: '', copySummary: '' };
      }
      const totalWh = ah * volt;
      const usableWh = totalWh * (eff / 100) * (dod / 100);
      const hrs = usableWh / load;
      return {
        primaryLabel: 'Estimated Backup Time',
        primaryValue: formatDuration(hrs * 3600),
        primarySub: `${hrs.toFixed(2)} hours @ ${load} W load`,
        rows: [
          { label: 'Total Stored Energy', value: `${totalWh.toFixed(0)} Wh (${(totalWh / 1000).toFixed(2)} kWh)` },
          { label: 'Net Usable Energy', value: `${usableWh.toFixed(0)} Wh`, highlight: true },
        ],
        formulaUsed: 'Hours = (Ah × V × Eff% × DoD%) / Load (W)',
        copySummary: `${ah}Ah ${volt}V battery @ ${load}W = ~${formatDuration(hrs * 3600)}`,
      };
    },
  },
  {
    slug: 'battery-capacity-converter',
    name: 'Battery Capacity Converter',
    primaryCategory: 'battery-tools',
    categories: ['battery-tools', 'converter-tools', 'data-unit-converter-tools'],
    iconName: 'ArrowLeftRight',
    tone: 'gold',
    deviceTypes: ['Phone', 'Laptop', 'General'],
    toolType: 'Converter',
    shortDescription: 'Convert freely between mAh, Ah, Wh, kWh, and Joules at any battery voltage.',
    description: 'Bidirectional battery unit converter covering milliamp-hours, amp-hours, watt-hours, kilowatt-hours, and energy in Joules.',
    keywords: ['battery capacity converter', 'wh to mah', 'ah to wh', 'joules converter'],
    recentlyAdded: true,
    formulaNote: 'Wh = Ah × V · mAh = (Wh ÷ V) × 1000 · J = Wh × 3600',
    tips: ['Always match the cell nominal voltage (e.g., 3.7V for power banks, 12V for lead-acid batteries).'],
    faqs: [{ question: 'Can I convert Wh directly back to mAh?', answer: 'Yes—select Watt-hours (Wh) as the input unit and enter the battery voltage.' }],
    relatedSlugs: ['mah-to-wh-converter', 'battery-capacity-calculator'],
    mode: 'schema',
    fields: [
      { key: 'val', label: 'Value', type: 'number', defaultValue: 50, min: 0.001, max: 1e8, step: 1 },
      { key: 'unit', label: 'Unit', type: 'select', defaultValue: 'Wh', options: [{ label: 'mAh', value: 'mAh' }, { label: 'Ah', value: 'Ah' }, { label: 'Wh', value: 'Wh' }, { label: 'kWh', value: 'kWh' }] },
      { key: 'voltage', label: 'Nominal Voltage', type: 'number', defaultValue: 3.7, min: 0.5, max: 500, step: 0.1, unit: 'V' },
    ],
    compute(v) {
      const val = numVal(v, 'val');
      const volt = numVal(v, 'voltage');
      if (!Number.isFinite(val) || val <= 0 || !Number.isFinite(volt) || volt <= 0) {
        return { error: 'Enter positive capacity and voltage.', rows: [], formulaUsed: '', copySummary: '' };
      }
      let wh = val;
      if (v.unit === 'mAh') wh = (val * volt) / 1000;
      if (v.unit === 'Ah') wh = val * volt;
      if (v.unit === 'kWh') wh = val * 1000;
      return {
        primaryLabel: 'Energy (Wh)',
        primaryValue: `${formatNumber(wh, 3)} Wh`,
        primarySub: `${formatNumber((wh / volt) * 1000, 1)} mAh @ ${volt} V`,
        rows: [
          { label: 'mAh', value: `${formatNumber((wh / volt) * 1000, 1)} mAh`, highlight: v.unit === 'Wh' },
          { label: 'Ah', value: `${formatNumber(wh / volt, 4)} Ah` },
          { label: 'kWh', value: `${formatNumber(wh / 1000, 5)} kWh` },
          { label: 'Joules', value: `${formatNumber(wh * 3600, 0)} J` },
        ],
        formulaUsed: 'Wh = Ah × V; mAh = (Wh / V) × 1000; Joules = Wh × 3600',
        copySummary: `${val} ${v.unit} @ ${volt}V = ${formatNumber(wh, 2)} Wh / ${formatNumber((wh / volt) * 1000, 0)} mAh`,
      };
    },
  },
  {
    slug: 'power-usage-calculator',
    name: 'Power Usage Calculator',
    primaryCategory: 'battery-tools',
    categories: ['battery-tools', 'calculator-tools', 'hardware-device-tools'],
    iconName: 'Plug',
    tone: 'rose',
    deviceTypes: ['General'],
    toolType: 'Calculator',
    shortDescription: 'Add multiple appliances to calculate combined Watts, daily kWh, and monthly electricity cost.',
    description: 'Interactive multi-device energy planner. Add laptops, monitors, routers, fans, lights, and appliances with individual hours/day to see total energy cost.',
    keywords: ['power usage calculator', 'appliance list kwh', 'home electricity estimator'],
    recentlyAdded: true,
    formulaNote: 'Total kWh = Σ (Watts × Qty × Hours) ÷ 1000',
    tips: ['Currency symbol automatically matches your remembered country preference (or defaults to $).'],
    faqs: [{ question: 'Are custom devices saved?', answer: 'Everything calculates immediately inside your browser session with one-click reset.' }],
    relatedSlugs: ['electricity-bill-calculator', 'electricity-consumption-calculator'],
    mode: 'custom',
    exampleInputText: 'Laptop (45W × 8h) + Monitor (30W × 8h) + Router (12W × 24h)',
    exampleOutputText: '0.888 kWh/day · 26.64 kWh/month',
  },
  {
    slug: 'electricity-bill-calculator',
    name: 'Electricity Bill Calculator',
    primaryCategory: 'battery-tools',
    categories: ['battery-tools', 'calculator-tools'],
    iconName: 'Calculator',
    tone: 'bronze',
    deviceTypes: ['General'],
    toolType: 'Calculator',
    shortDescription: 'Calculate monthly electricity bills from meter units (kWh), rate per unit, and fixed charges.',
    description:
      'Estimate your electricity bill using kWh units consumed (or meter readings), your tariff per kWh, fixed service charges, and optional tax %. Adapts currency to your selected country.',
    keywords: ['electricity bill calculator', 'kwh cost', 'power bill estimator', 'unit rate calculator'],
    featured: true,
    popular: true,
    recentlyAdded: true,
    formulaNote: 'Total = ((Units × Rate) + Fixed Charge) × (1 + Tax %)',
    tips: ['Select your country on the Countries page to format results in INR (₹), USD ($), GBP (£), EUR (€), AED, SGD, or JPY (¥).'],
    faqs: [{ question: 'Does this include tiered utility slabs?', answer: 'Enter your average effective rate per unit; slab structures vary by utility provider.' }],
    relatedSlugs: ['power-usage-calculator', 'electricity-consumption-calculator'],
    mode: 'schema',
    fields: [
      { key: 'units', label: 'Units Consumed (kWh)', type: 'number', defaultValue: 250, min: 0, max: 100000, step: 1, unit: 'kWh' },
      { key: 'rate', label: 'Rate per Unit (kWh)', type: 'number', defaultValue: 8, min: 0, max: 500, step: 0.1 },
      { key: 'fixed', label: 'Fixed Charge (Optional)', type: 'number', defaultValue: 50, min: 0, max: 10000, step: 1 },
      { key: 'taxPct', label: 'Tax / Duty % (Optional)', type: 'number', defaultValue: 5, min: 0, max: 100, step: 0.5, unit: '%' },
    ],
    compute(v, ctx) {
      const units = numVal(v, 'units');
      const rate = numVal(v, 'rate');
      const fixed = numVal(v, 'fixed');
      const tax = numVal(v, 'taxPct');
      if ([units, rate, fixed, tax].some((x) => !Number.isFinite(x) || x < 0)) {
        return { error: 'Enter non-negative numeric values.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const energyCost = units * rate;
      const subtotal = energyCost + fixed;
      const taxAmt = subtotal * (tax / 100);
      const total = subtotal + taxAmt;
      return {
        primaryLabel: `Estimated Bill (${ctx.currencyCode})`,
        primaryValue: `${ctx.currencySymbol}${total.toFixed(2)}`,
        primarySub: `${units} kWh @ ${ctx.currencySymbol}${rate}/unit`,
        rows: [
          { label: 'Energy Charges', value: `${ctx.currencySymbol}${energyCost.toFixed(2)}` },
          { label: 'Fixed Charges', value: `${ctx.currencySymbol}${fixed.toFixed(2)}` },
          { label: `Taxes / Duty (${tax}%)`, value: `${ctx.currencySymbol}${taxAmt.toFixed(2)}` },
          { label: 'Effective Cost per kWh', value: units > 0 ? `${ctx.currencySymbol}${(total / units).toFixed(2)}/kWh` : '—', highlight: true },
        ],
        formulaUsed: 'Total = (Units × Rate + Fixed) × (1 + Tax% / 100)',
        copySummary: `Electricity Bill: ${units} kWh → ${ctx.currencySymbol}${total.toFixed(2)}`,
      };
    },
  },
  {
    slug: 'ups-backup-calculator',
    name: 'UPS Backup Calculator',
    primaryCategory: 'battery-tools',
    categories: ['battery-tools', 'hardware-device-tools', 'calculator-tools'],
    iconName: 'ShieldCheck',
    tone: 'plum',
    deviceTypes: ['Desktop', 'Network', 'General'],
    toolType: 'Calculator',
    shortDescription: 'Check safe UPS VA capacity, load %, and estimated runtime minutes for PCs and routers.',
    description: 'Size a desktop or Wi-Fi router UPS properly by comparing real load Watts against UPS VA rating and power factor, plus estimated battery runtime.',
    keywords: ['ups backup calculator', 'ups runtime', 'va to watts ups'],
    recentlyAdded: true,
    formulaNote: 'Max Watts = VA × Power Factor · Runtime = (Wh × Eff) ÷ Load W',
    tips: ['Always keep UPS load below 75–80% of its rated capacity for safe surge headroom and longer battery life.'],
    faqs: [{ question: 'Why is a 600 VA UPS often only 360 W?', answer: 'Most home UPS units use a 0.6 power factor (600 VA × 0.6 = 360 W max real load).' }],
    relatedSlugs: ['battery-backup-calculator', 'psu-wattage-estimator', 'power-consumption-calculator'],
    mode: 'schema',
    fields: [
      { key: 'va', label: 'UPS Rating', type: 'number', defaultValue: 1000, min: 100, max: 20000, step: 50, unit: 'VA' },
      { key: 'pf', label: 'Power Factor', type: 'number', defaultValue: 0.6, min: 0.4, max: 1.0, step: 0.05 },
      { key: 'loadW', label: 'Connected Load', type: 'number', defaultValue: 240, min: 1, max: 15000, step: 10, unit: 'W' },
      { key: 'battWh', label: 'Internal Battery Energy', type: 'number', defaultValue: 144, min: 10, max: 5000, step: 10, unit: 'Wh' },
    ],
    compute(v) {
      const va = numVal(v, 'va');
      const pf = numVal(v, 'pf');
      const load = numVal(v, 'loadW');
      const battWh = numVal(v, 'battWh');
      if ([va, pf, load, battWh].some((x) => !Number.isFinite(x) || x <= 0) || pf > 1) {
        return { error: 'Enter positive values and power factor between 0.1 and 1.0.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const maxW = va * pf;
      const loadPct = (load / maxW) * 100;
      const estHrs = (battWh * 0.78) / load;
      return {
        primaryLabel: 'Estimated UPS Runtime',
        primaryValue: load > maxW ? 'Overloaded' : formatDuration(estHrs * 3600),
        primarySub: `${loadPct.toFixed(0)}% load (${load} W / ${maxW.toFixed(0)} W max)`,
        rows: [
          { label: 'Max Real Watt Capacity', value: `${maxW.toFixed(0)} W` },
          { label: 'Capacity Status', value: loadPct > 100 ? 'Overload — Upgrade UPS' : loadPct > 80 ? 'High Load (>80%)' : 'Safe Headroom', highlight: true },
        ],
        formulaUsed: 'Max W = VA × PF; Runtime = (Battery Wh × 0.78) / Load W',
        copySummary: `${va} VA UPS (max ${maxW.toFixed(0)}W) @ ${load}W (${loadPct.toFixed(0)}%) = ~${formatDuration(estHrs * 3600)}`,
      };
    },
  },
  {
    slug: 'psu-wattage-estimator',
    name: 'Power Supply Wattage Estimator',
    primaryCategory: 'battery-tools',
    categories: ['battery-tools', 'hardware-device-tools', 'system-tools'],
    iconName: 'Cpu',
    tone: 'lavender',
    deviceTypes: ['Desktop'],
    toolType: 'Estimator',
    shortDescription: 'Estimate recommended PC PSU wattage from CPU TDP, GPU TDP, RAM, drives, and headroom.',
    description: 'Build a balanced desktop PC safely by totaling peak component power draw and adding recommended transient spike headroom (25–35%).',
    keywords: ['psu wattage calculator', 'pc power supply estimator', 'gpu cpu watt'],
    recentlyAdded: true,
    formulaNote: 'Recommended PSU = Peak Component Draw × (1 + Headroom %)',
    tips: ['Always round up to the next standard PSU tier (e.g., 550W, 650W, 750W, 850W, 1000W) with 80+ Bronze/Gold efficiency.'],
    faqs: [{ question: 'Why include 30% headroom?', answer: 'PSUs operate most efficiently and quietly around 50–70% load and handle brief GPU power spikes safely.' }],
    relatedSlugs: ['ups-backup-calculator', 'power-consumption-calculator'],
    mode: 'schema',
    fields: [
      { key: 'cpuW', label: 'CPU Peak Power / TDP', type: 'number', defaultValue: 105, min: 10, max: 500, step: 5, unit: 'W' },
      { key: 'gpuW', label: 'GPU Power / TGP', type: 'number', defaultValue: 220, min: 0, max: 1000, step: 10, unit: 'W' },
      { key: 'ramSticks', label: 'RAM Modules (~4W each)', type: 'number', defaultValue: 2, min: 1, max: 16, step: 1 },
      { key: 'ssds', label: 'SSDs / HDDs (~6W avg)', type: 'number', defaultValue: 2, min: 0, max: 20, step: 1 },
      { key: 'fans', label: 'Fans & Coolers (~4W each)', type: 'number', defaultValue: 4, min: 0, max: 20, step: 1 },
      { key: 'headroom', label: 'Safety Headroom', type: 'number', defaultValue: 30, min: 10, max: 60, step: 5, unit: '%' },
    ],
    compute(v) {
      const cpu = numVal(v, 'cpuW');
      const gpu = numVal(v, 'gpuW');
      const ram = numVal(v, 'ramSticks');
      const drives = numVal(v, 'ssds');
      const fans = numVal(v, 'fans');
      const head = numVal(v, 'headroom');
      if ([cpu, gpu, ram, drives, fans, head].some((x) => !Number.isFinite(x) || x < 0)) {
        return { error: 'Enter non-negative component values.', rows: [], formulaUsed: '', copySummary: '' };
      }
      const mobo = 45;
      const peakLoad = cpu + gpu + mobo + ram * 4 + drives * 6 + fans * 4;
      const withHeadroom = peakLoad * (1 + head / 100);
      const tiers = [450, 550, 650, 750, 850, 1000, 1200, 1600];
      const recommendedTier = tiers.find((t) => t >= withHeadroom) ?? Math.ceil(withHeadroom / 100) * 100;
      return {
        primaryLabel: 'Recommended PSU Rating',
        primaryValue: `${recommendedTier} W`,
        primarySub: `Est. peak load ${Math.round(peakLoad)} W + ${head}% headroom`,
        rows: [
          { label: 'Motherboard + USB Base', value: `${mobo} W` },
          { label: 'Estimated Peak Draw', value: `${Math.round(peakLoad)} W` },
          { label: 'Target Minimum PSU', value: `${Math.round(withHeadroom)} W`, highlight: true },
        ],
        formulaUsed: 'Peak = CPU + GPU + 45W (Mobo) + RAM×4 + Drives×6 + Fans×4',
        copySummary: `PC peak draw ~${Math.round(peakLoad)}W → Recommended ${recommendedTier}W PSU`,
      };
    },
  },

  /* =========================================================================
   * H. SYSTEM & UTILITY TOOLS (4 NEW + EXISTING timestamp & uuid!)
   * ========================================================================= */
  {
    slug: 'qr-code-generator',
    name: 'QR Code Generator',
    primaryCategory: 'system-tools',
    categories: ['system-tools', 'mobile-utilities', 'image-media-tools'],
    iconName: 'QrCode',
    tone: 'bronze',
    deviceTypes: ['Phone', 'Laptop', 'General'],
    toolType: 'Generator',
    shortDescription: 'Generate crisp, scannable QR codes for URLs, text, Wi-Fi, or emails with PNG & SVG download.',
    description:
      'Create high-resolution QR codes directly in your browser using the standards-compliant QR encoder. Customize colors, error correction level (L/M/Q/H), and size, then export as PNG or SVG.',
    keywords: ['qr code generator', 'create qr code', 'qr png svg', 'free qr maker'],
    featured: true,
    popular: true,
    recentlyAdded: true,
    formulaNote: 'Generated 100% locally in your browser using Reed-Solomon error correction (L/M/Q/H).',
    tips: ['Always keep high contrast between the dark foreground modules and light background so phone cameras scan reliably.'],
    faqs: [{ question: 'Do these QR codes expire?', answer: 'No—they encode your text/URL directly with no redirect service or expiration.' }],
    relatedSlugs: ['url-encoder', 'password-generator', 'uuid-generator'],
    mode: 'custom',
    exampleInputText: 'https://rajtechbox.online',
    exampleOutputText: 'Scannable PNG & SVG QR code generated locally',
  },
  {
    slug: 'password-generator',
    name: 'Password Generator',
    primaryCategory: 'security-privacy-tools',
    categories: ['security-privacy-tools', 'system-tools'],
    iconName: 'KeyRound',
    tone: 'plum',
    deviceTypes: ['General', 'Phone', 'Laptop'],
    toolType: 'Generator',
    shortDescription: 'Create strong, cryptographically random passwords with entropy score and zero server calls.',
    description:
      'Generate unpredictable passwords from 6 to 64 characters using the browser Web Crypto CSPRNG (crypto.getRandomValues). Toggle uppercase, lowercase, numbers, symbols, and ambiguous characters.',
    keywords: ['password generator', 'strong password', 'random password', 'entropy'],
    featured: true,
    popular: true,
    recentlyAdded: true,
    formulaNote: 'Entropy (bits) = Length × log₂(Character Pool Size)',
    tips: ['Aim for 16+ characters with mixed groups (~95+ bits of entropy) for important accounts.'],
    faqs: [{ question: 'Are generated passwords stored anywhere?', answer: 'Never. Generation occurs strictly inside local browser memory via Web Crypto.' }],
    relatedSlugs: ['uuid-generator', 'hash-generator'],
    mode: 'custom',
    exampleInputText: 'Length: 18 · Upper + Lower + Numbers + Symbols',
    exampleOutputText: 'Generated locally with ~118 bits entropy',
  },
  {
    slug: 'text-case-converter',
    name: 'Text Case Converter',
    primaryCategory: 'text-code-tools',
    categories: ['text-code-tools', 'file-document-tools'],
    iconName: 'Type',
    tone: 'lavender',
    deviceTypes: ['General'],
    toolType: 'Formatter',
    shortDescription: 'Convert text between UPPER, lower, Title, Sentence, camelCase, snake_case, and kebab-case.',
    description:
      'Transform headings, variable names, slugs, and paragraphs across 10 formatting styles immediately with one-click copy.',
    keywords: ['text case converter', 'uppercase lowercase', 'title case', 'camelcase', 'snake case'],
    popular: true,
    recentlyAdded: true,
    formulaNote: 'Pure client-side string tokenization and case transformation.',
    tips: ['Use kebab-case for clean URL slugs and camelCase or snake_case for code identifiers.'],
    faqs: [{ question: 'Does it preserve line breaks?', answer: 'Sentence, upper, lower, and title modes preserve multi-line formatting.' }],
    relatedSlugs: ['word-character-counter', 'url-encoder'],
    mode: 'custom',
    exampleInputText: 'smart tech tools platform',
    exampleOutputText: 'Title: Smart Tech Tools Platform · Slug: smart-tech-tools-platform',
  },
  {
    slug: 'word-character-counter',
    name: 'Word & Character Counter',
    primaryCategory: 'text-code-tools',
    categories: ['text-code-tools', 'file-document-tools'],
    iconName: 'FileText',
    tone: 'rose',
    deviceTypes: ['General'],
    toolType: 'Checker',
    shortDescription: 'Count words, characters (with/without spaces), sentences, paragraphs, bytes, and reading time.',
    description:
      'Analyze essays, captions, code comments, and meta descriptions live in your browser with accurate word, character, line, sentence, and speaking-time estimates.',
    keywords: ['word counter', 'character counter', 'reading time', 'text analyzer'],
    popular: true,
    recentlyAdded: true,
    formulaNote: 'Reading Time = Words ÷ 200 WPM · Speaking Time = Words ÷ 130 WPM',
    tips: ['Ideal SEO meta descriptions stay under ~155–160 characters; titles under ~60 characters.'],
    faqs: [{ question: 'Does UTF-8 byte count differ from character count?', answer: 'Yes—emojis and non-ASCII characters use 2 to 4 bytes each in UTF-8.' }],
    relatedSlugs: ['text-case-converter', 'base64-encoder'],
    mode: 'custom',
    exampleInputText: 'Paste or type any paragraph to analyze...',
    exampleOutputText: 'Words, Characters, Sentences, Paragraphs, Bytes, Reading Time',
  },
];

export const TECH_TOOL_SPEC_MAP = new Map<string, TechToolSpec>(
  TECH_TOOL_SPECS.map((spec) => [spec.slug, spec]),
);
