export function formatDuration(secondsTotal: number): string {
  if (!Number.isFinite(secondsTotal) || secondsTotal < 0) return '—';
  if (secondsTotal < 1) return `${(secondsTotal * 1000).toFixed(0)} ms`;
  if (secondsTotal < 60) return `${secondsTotal.toFixed(1)} sec`;
  const days = Math.floor(secondsTotal / 86400);
  const hours = Math.floor((secondsTotal % 86400) / 3600);
  const mins = Math.floor((secondsTotal % 3600) / 60);
  const secs = Math.floor(secondsTotal % 60);
  const parts: string[] = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (mins > 0) parts.push(`${mins}m`);
  if (secs > 0 && days === 0) parts.push(`${secs}s`);
  return parts.join(' ') || '0s';
}

export function formatNumber(n: number, maxDecimals = 4): string {
  if (!Number.isFinite(n)) return '—';
  if (Math.abs(n) !== 0 && (Math.abs(n) >= 1e12 || Math.abs(n) < 1e-6)) {
    return n.toExponential(4);
  }
  return Number(n.toFixed(maxDecimals)).toLocaleString('en-US', {
    maximumFractionDigits: maxDecimals,
  });
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function calculateScreenMetrics(widthPx: number, heightPx: number, diagonalInches: number) {
  const diagPx = Math.sqrt(widthPx * widthPx + heightPx * heightPx);
  const ppi = diagPx / diagonalInches;
  const g = gcd(widthPx, heightPx);
  const ratioW = Math.round(widthPx / g);
  const ratioH = Math.round(heightPx / g);
  const angleRad = Math.atan2(heightPx, widthPx);
  const widthInches = diagonalInches * Math.cos(angleRad);
  const heightInches = diagonalInches * Math.sin(angleRad);
  const widthCm = widthInches * 2.54;
  const heightCm = heightInches * 2.54;
  const areaSqIn = widthInches * heightInches;
  const areaSqCm = widthCm * heightCm;
  const totalPixels = widthPx * heightPx;
  const dotPitchMm = 25.4 / ppi;

  return {
    diagPx,
    ppi,
    ratioW,
    ratioH,
    aspectDecimal: widthPx / heightPx,
    widthInches,
    heightInches,
    widthCm,
    heightCm,
    areaSqIn,
    areaSqCm,
    totalPixels,
    megapixels: totalPixels / 1e6,
    dotPitchMm,
  };
}

export function calculateTransferTimeSeconds(
  fileSizeValue: number,
  fileUnit: 'KB' | 'MB' | 'GB' | 'TB',
  speedValue: number,
  speedUnit: 'Kbps' | 'Mbps' | 'Gbps' | 'KB/s' | 'MB/s' | 'GB/s',
  useBinary = false,
): number {
  const base = useBinary ? 1024 : 1000;
  const sizeMult: Record<string, number> = {
    KB: base,
    MB: base ** 2,
    GB: base ** 3,
    TB: base ** 4,
  };
  const totalBytes = fileSizeValue * (sizeMult[fileUnit] ?? base ** 2);
  let bytesPerSec = 0;
  switch (speedUnit) {
    case 'Kbps':
      bytesPerSec = (speedValue * 1000) / 8;
      break;
    case 'Mbps':
      bytesPerSec = (speedValue * 1e6) / 8;
      break;
    case 'Gbps':
      bytesPerSec = (speedValue * 1e9) / 8;
      break;
    case 'KB/s':
      bytesPerSec = speedValue * base;
      break;
    case 'MB/s':
      bytesPerSec = speedValue * base ** 2;
      break;
    case 'GB/s':
      bytesPerSec = speedValue * base ** 3;
      break;
  }
  return bytesPerSec > 0 ? totalBytes / bytesPerSec : NaN;
}

/* =========================================================================
 * SUBNET CALCULATOR (IPv4 CIDR)
 * ========================================================================= */
export interface SubnetResult {
  valid: boolean;
  error?: string;
  ip?: string;
  cidr?: number;
  subnetMask?: string;
  wildcardMask?: string;
  networkAddress?: string;
  broadcastAddress?: string;
  firstUsable?: string;
  lastUsable?: string;
  totalAddresses?: number;
  usableHosts?: number;
  ipClass?: string;
  binaryIp?: string;
  binaryMask?: string;
}

function ipToInt(parts: number[]): number {
  return (((parts[0] << 24) >>> 0) + ((parts[1] << 16) >>> 0) + ((parts[2] << 8) >>> 0) + (parts[3] >>> 0)) >>> 0;
}

function intToIp(num: number): string {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
}

function intToBinaryOctets(num: number): string {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255]
    .map((o) => o.toString(2).padStart(8, '0'))
    .join('.');
}

export function parseIpv4(input: string): number[] | null {
  const trimmed = input.trim();
  const parts = trimmed.split('.');
  if (parts.length !== 4) return null;
  const nums = parts.map((p) => (/^\d+$/.test(p) ? Number(p) : -1));
  if (nums.some((n) => n < 0 || n > 255 || Number.isNaN(n))) return null;
  return nums;
}

function getIpv4Class(firstOctet: number): string {
  if (firstOctet <= 127) return 'Class A';
  if (firstOctet <= 191) return 'Class B';
  if (firstOctet <= 223) return 'Class C';
  if (firstOctet <= 239) return 'Class D (Multicast)';
  return 'Class E (Experimental / Reserved)';
}

export function calculateSubnet(ipInput: string, cidrInput: number): SubnetResult {
  const parts = parseIpv4(ipInput);
  if (!parts) {
    return { valid: false, error: 'Enter a valid IPv4 address (e.g., 192.168.1.10).' };
  }
  if (!Number.isInteger(cidrInput) || cidrInput < 0 || cidrInput > 32) {
    return { valid: false, error: 'CIDR prefix length must be an integer between 0 and 32.' };
  }

  const ipInt = ipToInt(parts);
  const maskInt = cidrInput === 0 ? 0 : (0xffffffff << (32 - cidrInput)) >>> 0;
  const wildcardInt = (~maskInt) >>> 0;
  const networkInt = (ipInt & maskInt) >>> 0;
  const broadcastInt = (networkInt | wildcardInt) >>> 0;
  const totalAddresses = 2 ** (32 - cidrInput);

  let usableHosts: number;
  let firstUsable: string;
  let lastUsable: string;

  if (cidrInput === 32) {
    usableHosts = 1;
    firstUsable = intToIp(networkInt);
    lastUsable = intToIp(networkInt);
  } else if (cidrInput === 31) {
    usableHosts = 2;
    firstUsable = intToIp(networkInt);
    lastUsable = intToIp(broadcastInt);
  } else {
    usableHosts = Math.max(0, totalAddresses - 2);
    firstUsable = intToIp((networkInt + 1) >>> 0);
    lastUsable = intToIp((broadcastInt - 1) >>> 0);
  }

  return {
    valid: true,
    ip: parts.join('.'),
    cidr: cidrInput,
    subnetMask: intToIp(maskInt),
    wildcardMask: intToIp(wildcardInt),
    networkAddress: intToIp(networkInt),
    broadcastAddress: intToIp(broadcastInt),
    firstUsable,
    lastUsable,
    totalAddresses,
    usableHosts,
    ipClass: getIpv4Class(parts[0]),
    binaryIp: intToBinaryOctets(ipInt),
    binaryMask: intToBinaryOctets(maskInt),
  };
}

/* =========================================================================
 * IP ADDRESS INFORMATION (OFFLINE RFC PARSER)
 * ========================================================================= */
export interface IpInfoResult {
  valid: boolean;
  version?: 'IPv4' | 'IPv6';
  error?: string;
  normalized?: string;
  scope?: string;
  rfcNote?: string;
  ipClass?: string;
  integer?: string;
  hex?: string;
  binary?: string;
}

export function inspectIpAddressOffline(rawInput: string): IpInfoResult {
  const input = rawInput.trim();
  if (!input) {
    return { valid: false, error: 'Please enter an IPv4 or IPv6 address to inspect.' };
  }

  // IPv4 check
  const v4 = parseIpv4(input);
  if (v4) {
    const [a, b, c] = v4;
    const ipInt = ipToInt(v4);
    let scope = 'Global / Public Unicast Range';
    let rfcNote = 'Routable public IPv4 address (no live GeoIP lookup is performed).';

    if (a === 10) {
      scope = 'Private Network (RFC 1918)';
      rfcNote = 'Reserved for internal local area networks (10.0.0.0/8).';
    } else if (a === 172 && b >= 16 && b <= 31) {
      scope = 'Private Network (RFC 1918)';
      rfcNote = 'Reserved for internal local area networks (172.16.0.0/12).';
    } else if (a === 192 && b === 168) {
      scope = 'Private Network (RFC 1918)';
      rfcNote = 'Reserved for home and office local networks (192.168.0.0/16).';
    } else if (a === 127) {
      scope = 'Loopback (RFC 1122)';
      rfcNote = 'Points back to the local machine (127.0.0.0/8).';
    } else if (a === 169 && b === 254) {
      scope = 'Link-Local (RFC 3927)';
      rfcNote = 'Automatic private addressing when DHCP is unavailable (169.254.0.0/16).';
    } else if (a === 100 && b >= 64 && b <= 127) {
      scope = 'Carrier-Grade NAT (RFC 6598)';
      rfcNote = 'Shared address space used by ISPs for CG-NAT (100.64.0.0/10).';
    } else if (a === 0) {
      scope = 'Current Network / Unspecified';
      rfcNote = 'Reserved software/source block (0.0.0.0/8).';
    } else if (a >= 224 && a <= 239) {
      scope = 'Multicast (RFC 5771)';
      rfcNote = 'Group multicast traffic range (224.0.0.0/4).';
    } else if (a === 192 && b === 0 && c === 2) {
      scope = 'Documentation (RFC 5737)';
      rfcNote = 'TEST-NET-1 reserved for examples and documentation.';
    } else if (a >= 240) {
      scope = 'Reserved / Experimental';
      rfcNote = 'Reserved for future use (240.0.0.0/4).';
    }

    return {
      valid: true,
      version: 'IPv4',
      normalized: v4.join('.'),
      scope,
      rfcNote,
      ipClass: getIpv4Class(a),
      integer: ipInt.toString(10),
      hex: `0x${ipInt.toString(16).toUpperCase().padStart(8, '0')}`,
      binary: intToBinaryOctets(ipInt),
    };
  }

  // IPv6 expansion & validation
  const ipv6Regex = /^(?:[0-9a-fA-F]{0,4}:){2,7}[0-9a-fA-F]{0,4}$/;
  if (ipv6Regex.test(input) && (input.match(/::/g) || []).length <= 1) {
    const halves = input.split('::');
    const left = halves[0] ? halves[0].split(':') : [];
    const right = halves.length === 2 && halves[1] ? halves[1].split(':') : [];
    const missing = 8 - (left.length + right.length);
    if ((halves.length === 1 && left.length === 8) || (halves.length === 2 && missing >= 1)) {
      const fullGroups = [
        ...left,
        ...Array(halves.length === 2 ? missing : 0).fill('0'),
        ...right,
      ].map((g) => g.toLowerCase().padStart(4, '0'));
      const expanded = fullGroups.join(':');
      const firstHex = parseInt(fullGroups[0], 16);

      let scope = 'Global Unicast (or Reserved)';
      let rfcNote = 'Valid 128-bit IPv6 address parsed offline.';
      if (expanded === '0000:0000:0000:0000:0000:0000:0000:0001') {
        scope = 'Loopback (::1)';
        rfcNote = 'IPv6 localhost loopback address.';
      } else if (expanded === '0000:0000:0000:0000:0000:0000:0000:0000') {
        scope = 'Unspecified (::)';
        rfcNote = 'Indicates the absence of an address.';
      } else if ((firstHex & 0xfe00) === 0xfc00) {
        scope = 'Unique Local Address (RFC 4193)';
        rfcNote = 'Private IPv6 address block (fc00::/7).';
      } else if ((firstHex & 0xffc0) === 0xfe80) {
        scope = 'Link-Local Unicast (fe80::/10)';
        rfcNote = 'Valid only on the local network segment.';
      } else if ((firstHex & 0xff00) === 0xff00) {
        scope = 'Multicast (ff00::/8)';
        rfcNote = 'IPv6 multicast group address.';
      } else if (fullGroups[0] === '2001' && fullGroups[1] === '0db8') {
        scope = 'Documentation (RFC 3849)';
        rfcNote = 'Reserved strictly for technical documentation examples.';
      } else if ((firstHex & 0xe000) === 0x2000) {
        scope = 'Global Unicast (2000::/3)';
        rfcNote = 'Publicly routable IPv6 address space.';
      }

      return {
        valid: true,
        version: 'IPv6',
        normalized: expanded,
        scope,
        rfcNote,
      };
    }
  }

  return {
    valid: false,
    error: 'Invalid IP address format. Enter a valid IPv4 (e.g., 192.168.1.1) or IPv6 address (e.g., 2001:db8::1).',
  };
}

/* =========================================================================
 * PASSWORD GENERATOR (WEB CRYPTO CSPRNG)
 * ========================================================================= */
export interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
}

export function generateSecurePassword(options: PasswordOptions): {
  password: string;
  entropyBits: number;
  strengthLabel: string;
  strengthPercent: number;
  error?: string;
} {
  let upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let lower = 'abcdefghijklmnopqrstuvwxyz';
  let digits = '0123456789';
  const syms = '!@#$%^&*()-_=+[]{}|;:,.<>?';

  if (options.excludeAmbiguous) {
    upper = upper.replace(/[IO]/g, '');
    lower = lower.replace(/[lo]/g, '');
    digits = digits.replace(/[01]/g, '');
  }

  const pools: string[] = [];
  if (options.uppercase) pools.push(upper);
  if (options.lowercase) pools.push(lower);
  if (options.numbers) pools.push(digits);
  if (options.symbols) pools.push(syms);

  if (pools.length === 0) {
    return {
      password: '',
      entropyBits: 0,
      strengthLabel: 'Select at least 1 character set',
      strengthPercent: 0,
      error: 'Enable at least one character group (uppercase, lowercase, numbers, or symbols).',
    };
  }

  const combined = pools.join('');
  const length = Math.max(4, Math.min(128, Math.round(options.length)));
  const randomBuffer = new Uint32Array(length);

  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(randomBuffer);
  } else {
    throw new Error('Secure Web Crypto API is unavailable in this browser.');
  }

  const chars: string[] = [];
  // Ensure at least one character from each selected pool when length permits
  pools.forEach((pool, idx) => {
    if (idx < length) {
      chars.push(pool[randomBuffer[idx] % pool.length]);
    }
  });
  for (let i = chars.length; i < length; i++) {
    chars.push(combined[randomBuffer[i] % combined.length]);
  }
  // Fisher-Yates shuffle using CSPRNG
  const shuffleBuf = new Uint32Array(chars.length);
  crypto.getRandomValues(shuffleBuf);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = shuffleBuf[i] % (i + 1);
    const tmp = chars[i];
    chars[i] = chars[j];
    chars[j] = tmp;
  }

  const entropyBits = length * Math.log2(combined.length);
  let strengthLabel = 'Weak';
  let strengthPercent = 25;
  if (entropyBits >= 100) {
    strengthLabel = 'Very Strong';
    strengthPercent = 100;
  } else if (entropyBits >= 72) {
    strengthLabel = 'Strong';
    strengthPercent = 78;
  } else if (entropyBits >= 50) {
    strengthLabel = 'Moderate';
    strengthPercent = 54;
  }

  return {
    password: chars.join(''),
    entropyBits,
    strengthLabel,
    strengthPercent,
  };
}

/* =========================================================================
 * TEXT CASE CONVERTER & WORD COUNTER
 * ========================================================================= */
export function convertTextCase(text: string, mode: string): string {
  const words = (input: string) =>
    input
      .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .replace(/[_\-]+/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

  switch (mode) {
    case 'upper':
      return text.toUpperCase();
    case 'lower':
      return text.toLowerCase();
    case 'title':
      return text
        .toLowerCase()
        .replace(/\b([a-z])/g, (m) => m.toUpperCase());
    case 'sentence':
      return text
        .toLowerCase()
        .replace(/(^\s*[a-z]|[.!?]\s+[a-z])/g, (m) => m.toUpperCase());
    case 'camel': {
      const w = words(text);
      return w
        .map((part, i) =>
          i === 0 ? part.toLowerCase() : part[0].toUpperCase() + part.slice(1).toLowerCase(),
        )
        .join('');
    }
    case 'pascal':
      return words(text)
        .map((part) => part[0].toUpperCase() + part.slice(1).toLowerCase())
        .join('');
    case 'snake':
      return words(text)
        .map((p) => p.toLowerCase())
        .join('_');
    case 'kebab':
      return words(text)
        .map((p) => p.toLowerCase())
        .join('-');
    case 'constant':
      return words(text)
        .map((p) => p.toUpperCase())
        .join('_');
    case 'alternating':
      return [...text]
        .map((ch, idx) => (idx % 2 === 0 ? ch.toLowerCase() : ch.toUpperCase()))
        .join('');
    default:
      return text;
  }
}

export function analyzeTextStats(text: string) {
  const chars = text.length;
  const charsNoSpaces = text.replace(/\s+/g, '').length;
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const lines = text ? text.split(/\r\n|\r|\n/).length : 0;
  const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length : 0;
  const sentences = trimmed ? (trimmed.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || []).filter((s) => s.trim().length > 0).length : 0;
  const readingMinutes = words / 200;
  const speakingMinutes = words / 130;
  const bytes = new TextEncoder().encode(text).length;

  return {
    chars,
    charsNoSpaces,
    words,
    lines,
    paragraphs,
    sentences,
    readingMinutes,
    speakingMinutes,
    bytes,
  };
}
