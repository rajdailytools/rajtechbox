import beautify from 'js-beautify';

export interface ByteStats {
  originalBytes: number;
  outputBytes: number;
  savedBytes: number;
  savedPercent: number;
}

export function getByteLength(text: string): number {
  return new TextEncoder().encode(text).length;
}

export function computeByteStats(original: string, output: string): ByteStats {
  const originalBytes = getByteLength(original);
  const outputBytes = getByteLength(output);
  const savedBytes = originalBytes - outputBytes;
  const savedPercent =
    originalBytes > 0 ? Number(((savedBytes / originalBytes) * 100).toFixed(1)) : 0;
  return { originalBytes, outputBytes, savedBytes, savedPercent };
}

/* =========================================================================
 * 1 & 2. JSON FORMATTER & JSON VALIDATOR
 * ========================================================================= */

function sortJsonKeysRecursively(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortJsonKeysRecursively);
  }
  if (value !== null && typeof value === 'object') {
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort((a, b) =>
      a.localeCompare(b),
    )) {
      sorted[key] = sortJsonKeysRecursively((value as Record<string, unknown>)[key]);
    }
    return sorted;
  }
  return value;
}

export interface JsonValidationResult {
  valid: boolean;
  formatted?: string;
  error?: string;
  line?: number;
  column?: number;
  rootType?: string;
  keyCount?: number;
  arrayItems?: number;
  maxDepth?: number;
  byteSize?: number;
}

function extractLineColFromJsonError(
  input: string,
  errorMessage: string,
): { line?: number; column?: number } {
  const lineColMatch = errorMessage.match(/line\s+(\d+)\s+column\s+(\d+)/i);
  if (lineColMatch) {
    return {
      line: Number(lineColMatch[1]),
      column: Number(lineColMatch[2]),
    };
  }
  const posMatch = errorMessage.match(/position\s+(\d+)/i);
  if (posMatch) {
    const pos = Math.min(Number(posMatch[1]), input.length);
    const slice = input.slice(0, pos);
    const lines = slice.split('\n');
    return {
      line: lines.length,
      column: lines[lines.length - 1].length + 1,
    };
  }
  return {};
}

function inspectJsonStructure(value: unknown): {
  rootType: string;
  keyCount: number;
  arrayItems: number;
  maxDepth: number;
} {
  let keyCount = 0;
  let arrayItems = 0;

  function walk(node: unknown, depth: number): number {
    if (Array.isArray(node)) {
      arrayItems += node.length;
      if (node.length === 0) return depth;
      let deepest = depth;
      for (const item of node) {
        deepest = Math.max(deepest, walk(item, depth + 1));
      }
      return deepest;
    }
    if (node !== null && typeof node === 'object') {
      const entries = Object.entries(node as Record<string, unknown>);
      keyCount += entries.length;
      if (entries.length === 0) return depth;
      let deepest = depth;
      for (const [, val] of entries) {
        deepest = Math.max(deepest, walk(val, depth + 1));
      }
      return deepest;
    }
    return depth;
  }

  const rootType = Array.isArray(value)
    ? 'Array'
    : value === null
      ? 'Null'
      : typeof value === 'object'
        ? 'Object'
        : typeof value === 'string'
          ? 'String'
          : typeof value === 'number'
            ? 'Number'
            : 'Boolean';

  const maxDepth = walk(value, 0);
  return { rootType, keyCount, arrayItems, maxDepth };
}

export function validateJson(input: string): JsonValidationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter JSON content to validate.' };
  }
  try {
    const parsed = JSON.parse(trimmed);
    const stats = inspectJsonStructure(parsed);
    return {
      valid: true,
      formatted: JSON.stringify(parsed, null, 2),
      byteSize: getByteLength(trimmed),
      ...stats,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Invalid JSON syntax.';
    const { line, column } = extractLineColFromJsonError(trimmed, message);
    return {
      valid: false,
      error: message,
      line,
      column,
    };
  }
}

export function formatJson(
  input: string,
  indent: '2' | '4' | 'tab' | 'minify' = '2',
  sortKeys = false,
): { output?: string; error?: string; line?: number; column?: number } {
  const trimmed = input.trim();
  if (!trimmed) {
    return { error: 'Please paste JSON input before formatting.' };
  }
  try {
    const parsed = JSON.parse(trimmed);
    const target = sortKeys ? sortJsonKeysRecursively(parsed) : parsed;
    const spacing =
      indent === 'minify' ? 0 : indent === 'tab' ? '\t' : Number(indent);
    const output =
      indent === 'minify'
        ? JSON.stringify(target)
        : JSON.stringify(target, null, spacing);
    return { output };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Invalid JSON syntax.';
    const { line, column } = extractLineColFromJsonError(trimmed, message);
    return { error: message, line, column };
  }
}

/* =========================================================================
 * 3, 4, 5. HTML / CSS / JAVASCRIPT FORMATTERS (powered by js-beautify)
 * ========================================================================= */

export type IndentChoice = '2' | '4' | 'tab';

function buildBeautifyIndent(indent: IndentChoice) {
  return indent === 'tab'
    ? { indent_with_tabs: true, indent_size: 1 }
    : { indent_with_tabs: false, indent_size: Number(indent) };
}

export function formatHtml(input: string, indent: IndentChoice = '2'): { output?: string; error?: string } {
  if (!input.trim()) return { error: 'Please enter HTML markup to format.' };
  try {
    const output = beautify.html(input, {
      ...buildBeautifyIndent(indent),
      preserve_newlines: true,
      max_preserve_newlines: 2,
      wrap_line_length: 0,
      end_with_newline: false,
    });
    return { output };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Failed to format HTML.' };
  }
}

export function formatCss(input: string, indent: IndentChoice = '2'): { output?: string; error?: string } {
  if (!input.trim()) return { error: 'Please enter CSS rules to format.' };
  try {
    const output = beautify.css(input, {
      ...buildBeautifyIndent(indent),
      newline_between_rules: true,
      selector_separator_newline: true,
      end_with_newline: false,
    });
    return { output };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Failed to format CSS.' };
  }
}

export function formatJavaScript(
  input: string,
  indent: IndentChoice = '2',
): { output?: string; error?: string } {
  if (!input.trim()) return { error: 'Please enter JavaScript code to format.' };
  try {
    const output = beautify.js(input, {
      ...buildBeautifyIndent(indent),
      space_in_empty_paren: false,
      preserve_newlines: true,
      max_preserve_newlines: 2,
      brace_style: 'collapse',
      end_with_newline: false,
    });
    return { output };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Failed to format JavaScript.' };
  }
}

/* =========================================================================
 * 6, 7, 8, 9. HTML / CSS / JAVASCRIPT / CODE MINIFIERS
 * ========================================================================= */

export function minifyHtml(
  input: string,
  removeComments = true,
): { output?: string; stats?: ByteStats; error?: string } {
  if (!input.trim()) return { error: 'Please enter HTML code to minify.' };
  try {
    const preserved: string[] = [];
    let working = input.replace(
      /<(pre|textarea|script|style)(\b[^>]*)>[\s\S]*?<\/\1>/gi,
      (match, tag: string, attrs: string) => {
        let content = match;
        const lowerTag = tag.toLowerCase();
        if (lowerTag === 'style') {
          const inner = match.replace(/^<style\b[^>]*>/i, '').replace(/<\/style>$/i, '');
          const minified = minifyCss(inner).output ?? inner;
          content = `<style${attrs}>${minified}</style>`;
        } else if (lowerTag === 'script' && !/src\s*=/i.test(attrs)) {
          const inner = match.replace(/^<script\b[^>]*>/i, '').replace(/<\/script>$/i, '');
          if (inner.trim()) {
            const minified = minifyJavaScript(inner).output ?? inner;
            content = `<script${attrs}>${minified}</script>`;
          }
        }
        const token = `__RAJTECHBOX_PRESERVE_${preserved.length}__`;
        preserved.push(content);
        return token;
      },
    );

    if (removeComments) {
      working = working.replace(/<!--(?!\s*\[if)[\s\S]*?-->/g, '');
    }

    working = working
      .replace(/\s+/g, ' ')
      .replace(/>\s+</g, '><')
      .replace(/\s+>/g, '>')
      .replace(/<\s+/g, '<')
      .trim();

    working = working.replace(/__RAJTECHBOX_PRESERVE_(\d+)__/g, (_, idx) => preserved[Number(idx)] ?? '');

    return {
      output: working,
      stats: computeByteStats(input, working),
    };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Unable to minify HTML.' };
  }
}

export function minifyCss(input: string): { output?: string; stats?: ByteStats; error?: string } {
  if (!input.trim()) return { error: 'Please enter CSS code to minify.' };
  try {
    const strings: string[] = [];
    const calcs: string[] = [];

    // 1. Protect quoted strings
    let working = input.replace(/(["'])(?:\\.|(?!\1).)*\1/g, (m) => {
      const token = `__CSS_STR_${strings.length}__`;
      strings.push(m);
      return token;
    });

    // 2. Strip /* ... */ comments (keep /*! license */ if needed? standard minify strips comments)
    working = working.replace(/\/\*[\s\S]*?\*\//g, '');

    // 3. Protect calc(...) expressions so + and - spaces stay intact
    working = working.replace(/calc\(([^()]+)\)/gi, (_, expr: string) => {
      const cleaned = expr.trim().replace(/\s+/g, ' ');
      const token = `__CSS_CALC_${calcs.length}__`;
      calcs.push(`calc(${cleaned})`);
      return token;
    });

    // 4. Compact whitespace safely
    working = working
      .replace(/\s+/g, ' ')
      .replace(/\s*([{}:;,>~])\s*/g, '$1')
      .replace(/;}/g, '}')
      .replace(/:\s+/g, ':')
      .trim();

    // 5. Restore protected calc() and quoted strings
    working = working.replace(/__CSS_CALC_(\d+)__/g, (_, idx) => calcs[Number(idx)] ?? '');
    working = working.replace(/__CSS_STR_(\d+)__/g, (_, idx) => strings[Number(idx)] ?? '');

    return {
      output: working,
      stats: computeByteStats(input, working),
    };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Unable to minify CSS.' };
  }
}

function isIdentChar(ch: string): boolean {
  return /[A-Za-z0-9_$]/.test(ch);
}

/**
 * Lexer-aware JavaScript minifier:
 * Preserves string literals, template literals, and regex literals,
 * strips single-line and multi-line comments, and compacts whitespace safely.
 */
export function minifyJavaScript(
  input: string,
): { output?: string; stats?: ByteStats; error?: string } {
  if (!input.trim()) return { error: 'Please enter JavaScript code to minify.' };
  try {
    const len = input.length;
    let i = 0;
    let out = '';
    let lastNonSpace = '';
    let pendingSpace = false;
    let pendingNewline = false;

    const regexAllowedAfter = new Set([
      '', '(', ',', '=', ':', '[', '!', '&', '|', '?', '{', '}', ';', '\n', '+', '-', '*', '%', '^', '~', '<', '>',
    ]);

    const getLastWord = (text: string): string => {
      const m = text.match(/([A-Za-z_$][A-Za-z0-9_$]*)$/);
      return m ? m[1] : '';
    };

    const canStartRegex = (): boolean => {
      if (regexAllowedAfter.has(lastNonSpace)) return true;
      const word = getLastWord(out);
      return ['return', 'case', 'throw', 'typeof', 'void', 'delete', 'in', 'instanceof', 'of', 'yield', 'await', 'else', 'do'].includes(word);
    };

    while (i < len) {
      const ch = input[i];
      const next = input[i + 1] ?? '';

      // Single-line comment
      if (ch === '/' && next === '/') {
        i += 2;
        while (i < len && input[i] !== '\n') i++;
        pendingNewline = true;
        continue;
      }

      // Multi-line comment
      if (ch === '/' && next === '*') {
        i += 2;
        let sawNewline = false;
        while (i < len && !(input[i] === '*' && input[i + 1] === '/')) {
          if (input[i] === '\n') sawNewline = true;
          i++;
        }
        i += 2;
        if (sawNewline) pendingNewline = true;
        else pendingSpace = true;
        continue;
      }

      // Whitespace
      if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') {
        if (ch === '\n') pendingNewline = true;
        else pendingSpace = true;
        i++;
        continue;
      }

      // Strings and template literals
      if (ch === '"' || ch === "'" || ch === '`') {
        if (pendingSpace || pendingNewline) {
          if (lastNonSpace && (isIdentChar(lastNonSpace) || lastNonSpace === ')' || lastNonSpace === ']')) {
            if (pendingNewline && ![';', '{', '}', ',', '(', '[', ':', '?', '=', '+', '-', '*', '/', '&', '|'].includes(lastNonSpace)) {
              out += '\n';
            } else if (isIdentChar(lastNonSpace)) {
              out += ' ';
            }
          }
          pendingSpace = false;
          pendingNewline = false;
        }
        const quote = ch;
        let literal = quote;
        i++;
        while (i < len) {
          const c = input[i];
          literal += c;
          if (c === '\\' && i + 1 < len) {
            i++;
            literal += input[i];
          } else if (c === quote) {
            i++;
            break;
          }
          i++;
        }
        out += literal;
        lastNonSpace = quote;
        continue;
      }

      // Regex literal
      if (ch === '/' && canStartRegex()) {
        if (pendingSpace && isIdentChar(lastNonSpace)) {
          out += ' ';
        }
        pendingSpace = false;
        pendingNewline = false;
        let literal = '/';
        i++;
        let inClass = false;
        while (i < len) {
          const c = input[i];
          literal += c;
          if (c === '\\' && i + 1 < len) {
            i++;
            literal += input[i];
          } else if (c === '[') {
            inClass = true;
          } else if (c === ']') {
            inClass = false;
          } else if (c === '/' && !inClass) {
            i++;
            while (i < len && /[a-z]/i.test(input[i])) {
              literal += input[i];
              i++;
            }
            break;
          }
          i++;
        }
        out += literal;
        lastNonSpace = '/';
        continue;
      }

      // Flush necessary separator before current token
      if (pendingSpace || pendingNewline) {
        const needsSpace =
          (isIdentChar(lastNonSpace) && isIdentChar(ch)) ||
          (lastNonSpace === '+' && ch === '+') ||
          (lastNonSpace === '-' && ch === '-') ||
          (lastNonSpace === '/' && ch === '/');

        const asiRisk =
          pendingNewline &&
          (isIdentChar(lastNonSpace) || lastNonSpace === ')' || lastNonSpace === ']' || lastNonSpace === '"' || lastNonSpace === "'" || lastNonSpace === '`') &&
          (isIdentChar(ch) || ch === '(' || ch === '[' || ch === '`' || ch === '/' || ch === '+' || ch === '-');

        if (asiRisk && !['return', 'throw', 'break', 'continue'].includes(getLastWord(out))) {
          out += '\n';
        } else if (asiRisk && ['return', 'throw', 'break', 'continue'].includes(getLastWord(out))) {
          out += '\n';
        } else if (needsSpace) {
          out += ' ';
        }
        pendingSpace = false;
        pendingNewline = false;
      }

      out += ch;
      lastNonSpace = ch;
      i++;
    }

    const finalOut = out.trim();
    return {
      output: finalOut,
      stats: computeByteStats(input, finalOut),
    };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Unable to minify JavaScript.' };
  }
}

export function minifyCode(
  language: 'html' | 'css' | 'javascript' | 'json',
  input: string,
): { output?: string; stats?: ByteStats; error?: string } {
  if (language === 'html') return minifyHtml(input, true);
  if (language === 'css') return minifyCss(input);
  if (language === 'javascript') return minifyJavaScript(input);
  const formatted = formatJson(input, 'minify');
  if (formatted.error || formatted.output === undefined) {
    return { error: formatted.error ?? 'Invalid JSON.' };
  }
  return {
    output: formatted.output,
    stats: computeByteStats(input, formatted.output),
  };
}

/* =========================================================================
 * 10 & 11. BASE64 ENCODER & DECODER (UTF-8 SAFE)
 * ========================================================================= */

export function encodeBase64Utf8(
  input: string,
  urlSafe = false,
): { output?: string; error?: string } {
  if (!input) return { error: 'Please enter text to encode.' };
  try {
    const bytes = new TextEncoder().encode(input);
    let binary = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    let encoded = btoa(binary);
    if (urlSafe) {
      encoded = encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }
    return { output: encoded };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Base64 encoding failed.' };
  }
}

export function decodeBase64Utf8(input: string): { output?: string; error?: string } {
  const cleaned = input.trim().replace(/\s+/g, '');
  if (!cleaned) return { error: 'Please enter a Base64 string to decode.' };

  if (!/^[A-Za-z0-9+/_-]*={0,2}$/.test(cleaned)) {
    return {
      error:
        'Invalid Base64 characters detected. Only A-Z, a-z, 0-9, +, /, -, _, and = padding are allowed.',
    };
  }

  try {
    let normalized = cleaned.replace(/-/g, '+').replace(/_/g, '/');
    const mod = normalized.length % 4;
    if (mod === 1) {
      return { error: 'Invalid Base64 length. The encoded string appears truncated.' };
    }
    if (mod > 0) {
      normalized += '='.repeat(4 - mod);
    }

    const binary = atob(normalized);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const decoded = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
    return { output: decoded };
  } catch {
    return {
      error: 'Unable to decode Base64 string. Please verify the input is valid Base64.',
    };
  }
}

/* =========================================================================
 * 12 & 13. URL ENCODER & DECODER
 * ========================================================================= */

export function encodeUrlText(
  input: string,
  mode: 'component' | 'full' = 'component',
  spaceAsPlus = false,
): { output?: string; error?: string } {
  if (!input) return { error: 'Please enter text or a URL to encode.' };
  try {
    let encoded = mode === 'component' ? encodeURIComponent(input) : encodeURI(input);
    if (spaceAsPlus) {
      encoded = encoded.replace(/%20/g, '+');
    }
    return { output: encoded };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'URL encoding failed.' };
  }
}

export interface ParsedUrlInfo {
  protocol: string;
  host: string;
  pathname: string;
  hash: string;
  params: Array<{ key: string; value: string }>;
}

export function decodeUrlText(
  input: string,
  plusAsSpace = false,
): { output?: string; parsed?: ParsedUrlInfo; error?: string } {
  if (!input.trim()) return { error: 'Please enter an encoded URL or string to decode.' };
  try {
    const prepared = plusAsSpace ? input.replace(/\+/g, '%20') : input;
    const decoded = decodeURIComponent(prepared);

    let parsed: ParsedUrlInfo | undefined;
    try {
      const candidate = /^https?:\/\//i.test(decoded.trim()) ? decoded.trim() : '';
      if (candidate) {
        const u = new URL(candidate);
        const params: Array<{ key: string; value: string }> = [];
        u.searchParams.forEach((value, key) => {
          params.push({ key, value });
        });
        parsed = {
          protocol: u.protocol,
          host: u.host,
          pathname: u.pathname,
          hash: u.hash,
          params,
        };
      }
    } catch {
      parsed = undefined;
    }

    return { output: decoded, parsed };
  } catch {
    return {
      error:
        'Malformed percent-encoding sequence (URIError). Check for incomplete "%" codes like "%2" or unencoded "%" characters.',
    };
  }
}

/* =========================================================================
 * 14. UUID GENERATOR (Web Crypto CSPRNG)
 * ========================================================================= */

function generateSingleUuidV4(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function generateUuids(options: {
  count: number;
  uppercase?: boolean;
  noHyphens?: boolean;
  urnPrefix?: boolean;
}): string[] {
  const safeCount = Math.max(1, Math.min(100, Math.floor(options.count || 1)));
  const results: string[] = [];
  for (let i = 0; i < safeCount; i++) {
    let id = generateSingleUuidV4();
    if (options.noHyphens) id = id.replace(/-/g, '');
    if (options.uppercase) id = id.toUpperCase();
    if (options.urnPrefix) id = `urn:uuid:${id}`;
    results.push(id);
  }
  return results;
}

/* =========================================================================
 * 15. REGEX TESTER
 * ========================================================================= */

export interface RegexMatchEntry {
  index: number;
  end: number;
  match: string;
  groups: string[];
  namedGroups: Record<string, string>;
}

export interface RegexTestResult {
  valid: boolean;
  error?: string;
  explanation?: string;
  matches: RegexMatchEntry[];
  segments: Array<{ text: string; isMatch: boolean; matchIndex?: number }>;
}

function explainRegexError(msg: string): string {
  if (/unterminated group/i.test(msg)) {
    return 'An opening parenthesis "(" was not closed with ")". Close the group or escape a literal parenthesis with "\\(".';
  }
  if (/unterminated character class/i.test(msg)) {
    return 'A character class "[" is missing its closing "]". Close the bracket or escape it as "\\[".';
  }
  if (/nothing to repeat/i.test(msg)) {
    return 'A quantifier (*, +, ?, or {n}) has no preceding token to repeat. Escape literal symbols like "\\+".';
  }
  if (/invalid escape/i.test(msg)) {
    return 'An invalid backslash escape sequence was encountered under the Unicode (u) flag.';
  }
  if (/range out of order/i.test(msg)) {
    return 'A character range inside [...] has its end character before its start character (for example [z-a]).';
  }
  return 'Check for unmatched brackets, unescaped special characters, or invalid quantifiers in your expression.';
}

export function runRegexTest(pattern: string, flags: string, testText: string): RegexTestResult {
  if (!pattern) {
    return {
      valid: true,
      matches: [],
      segments: testText ? [{ text: testText, isMatch: false }] : [],
    };
  }

  let regex: RegExp;
  try {
    regex = new RegExp(pattern, flags);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Invalid regular expression.';
    return {
      valid: false,
      error: message,
      explanation: explainRegexError(message),
      matches: [],
      segments: [],
    };
  }

  const matches: RegexMatchEntry[] = [];
  const isGlobal = flags.includes('g');
  const MAX_MATCHES = 500;

  if (isGlobal) {
    let m: RegExpExecArray | null;
    while ((m = regex.exec(testText)) !== null && matches.length < MAX_MATCHES) {
      matches.push({
        index: m.index,
        end: m.index + m[0].length,
        match: m[0],
        groups: m.slice(1).map((g) => (g === undefined ? '' : g)),
        namedGroups: m.groups ? { ...m.groups } : {},
      });
      if (m[0].length === 0) {
        regex.lastIndex += 1;
      }
    }
  } else {
    const m = regex.exec(testText);
    if (m) {
      matches.push({
        index: m.index,
        end: m.index + m[0].length,
        match: m[0],
        groups: m.slice(1).map((g) => (g === undefined ? '' : g)),
        namedGroups: m.groups ? { ...m.groups } : {},
      });
    }
  }

  const segments: Array<{ text: string; isMatch: boolean; matchIndex?: number }> = [];
  let cursor = 0;
  matches.forEach((entry, idx) => {
    if (entry.index > cursor) {
      segments.push({ text: testText.slice(cursor, entry.index), isMatch: false });
    }
    if (entry.end > entry.index) {
      segments.push({
        text: testText.slice(entry.index, entry.end),
        isMatch: true,
        matchIndex: idx,
      });
    } else {
      segments.push({ text: '∅', isMatch: true, matchIndex: idx });
    }
    cursor = Math.max(cursor, entry.end);
  });
  if (cursor < testText.length) {
    segments.push({ text: testText.slice(cursor), isMatch: false });
  }

  return { valid: true, matches, segments };
}

/* =========================================================================
 * 16. TIMESTAMP CONVERTER (SECONDS / MILLISECONDS + TIMEZONES)
 * ========================================================================= */

export type TimestampUnit = 'auto' | 'seconds' | 'milliseconds';

export const COMMON_TIMEZONES = [
  { value: 'LOCAL', label: 'Local Browser Timezone' },
  { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
  { value: 'Asia/Kolkata', label: 'Asia/Kolkata (IST, UTC+05:30)' },
  { value: 'America/New_York', label: 'America/New_York (EST/EDT)' },
  { value: 'America/Los_Angeles', label: 'America/Los_Angeles (PST/PDT)' },
  { value: 'Europe/London', label: 'Europe/London (GMT/BST)' },
  { value: 'Europe/Berlin', label: 'Europe/Berlin (CET/CEST)' },
  { value: 'Asia/Dubai', label: 'Asia/Dubai (GST, UTC+04:00)' },
  { value: 'Asia/Singapore', label: 'Asia/Singapore (SGT, UTC+08:00)' },
  { value: 'Asia/Tokyo', label: 'Asia/Tokyo (JST, UTC+09:00)' },
  { value: 'Australia/Sydney', label: 'Australia/Sydney (AEST/AEDT)' },
];

export interface TimestampConversionResult {
  valid: boolean;
  error?: string;
  detectedUnit?: 'seconds' | 'milliseconds';
  seconds?: number;
  milliseconds?: number;
  isoUtc?: string;
  selectedZoneFormatted?: string;
  utcFormatted?: string;
  resolvedTimezone?: string;
  relativeTime?: string;
}

function formatRelativeFromMs(targetMs: number): string {
  const diffSec = Math.round((targetMs - Date.now()) / 1000);
  const abs = Math.abs(diffSec);
  const suffix = diffSec >= 0 ? 'from now' : 'ago';
  if (abs < 60) return `${abs} second${abs === 1 ? '' : 's'} ${suffix}`;
  const mins = Math.round(abs / 60);
  if (mins < 60) return `${mins} minute${mins === 1 ? '' : 's'} ${suffix}`;
  const hours = Math.round(abs / 3600);
  if (hours < 48) return `${hours} hour${hours === 1 ? '' : 's'} ${suffix}`;
  const days = Math.round(abs / 86400);
  if (days < 365) return `${days} day${days === 1 ? '' : 's'} ${suffix}`;
  const years = (days / 365.25).toFixed(1);
  return `${years} years ${suffix}`;
}

export function convertTimestampToDate(
  rawInput: string,
  unit: TimestampUnit,
  timezone: string,
): TimestampConversionResult {
  const cleaned = rawInput.trim();
  if (!cleaned) return { valid: false, error: 'Please enter a Unix timestamp.' };
  if (!/^-?\d+(\.\d+)?$/.test(cleaned)) {
    return { valid: false, error: 'Timestamp must be a numeric Unix value (digits only, optional leading minus).' };
  }

  const num = Number(cleaned);
  if (!Number.isFinite(num)) {
    return { valid: false, error: 'Timestamp number is out of safe range.' };
  }

  const detectedUnit: 'seconds' | 'milliseconds' =
    unit === 'auto' ? (Math.abs(num) >= 1e11 ? 'milliseconds' : 'seconds') : unit;

  const ms = detectedUnit === 'seconds' ? Math.round(num * 1000) : Math.round(num);
  const date = new Date(ms);

  if (Number.isNaN(date.getTime())) {
    return { valid: false, error: 'Timestamp produces an out-of-range Date value.' };
  }

  const resolvedTz =
    timezone === 'LOCAL' ? Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC' : timezone;

  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: resolvedTz,
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZoneName: 'short',
  });

  const utcFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZoneName: 'short',
  });

  return {
    valid: true,
    detectedUnit,
    seconds: Math.floor(ms / 1000),
    milliseconds: ms,
    isoUtc: date.toISOString(),
    selectedZoneFormatted: formatter.format(date),
    utcFormatted: utcFormatter.format(date),
    resolvedTimezone: resolvedTz,
    relativeTime: formatRelativeFromMs(ms),
  };
}

export function convertDateToTimestamp(
  dateString: string,
  treatAsUtc: boolean,
): { valid: boolean; seconds?: number; milliseconds?: number; isoUtc?: string; error?: string } {
  if (!dateString.trim()) {
    return { valid: false, error: 'Please choose a date and time.' };
  }
  const normalized = treatAsUtc && !dateString.endsWith('Z') ? `${dateString}Z` : dateString;
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) {
    return { valid: false, error: 'Invalid date/time format.' };
  }
  const ms = date.getTime();
  return {
    valid: true,
    seconds: Math.floor(ms / 1000),
    milliseconds: ms,
    isoUtc: date.toISOString(),
  };
}

/* =========================================================================
 * 17. HASH GENERATOR (WEB CRYPTO API)
 * ========================================================================= */

export type HashAlgorithm = 'SHA-256' | 'SHA-512' | 'SHA-384' | 'SHA-1';

export interface HashResultMap {
  'SHA-256': string;
  'SHA-512': string;
  'SHA-384': string;
  'SHA-1': string;
}

export async function computeWebCryptoHashes(
  input: string,
  uppercase = false,
): Promise<{ hashes?: HashResultMap; error?: string }> {
  if (typeof crypto === 'undefined' || !crypto.subtle) {
    return {
      error:
        'Web Crypto API (crypto.subtle) is unavailable in this context. Please open this page over HTTPS or localhost.',
    };
  }
  try {
    const data = new TextEncoder().encode(input);
    const algos: HashAlgorithm[] = ['SHA-256', 'SHA-512', 'SHA-384', 'SHA-1'];
    const entries = await Promise.all(
      algos.map(async (algo) => {
        const buffer = await crypto.subtle.digest(algo, data);
        const bytes = new Uint8Array(buffer);
        let hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
        if (uppercase) hex = hex.toUpperCase();
        return [algo, hex] as const;
      }),
    );
    return {
      hashes: Object.fromEntries(entries) as unknown as HashResultMap,
    };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : 'Unable to compute Web Crypto hashes.',
    };
  }
}

/* =========================================================================
 * 18. COLOR CODE CONVERTER (HEX, RGB, HSL + WCAG CONTRAST)
 * ========================================================================= */

export interface ColorConversionResult {
  valid: boolean;
  error?: string;
  detectedFormat?: 'HEX' | 'RGB' | 'HSL';
  hex?: string;
  rgb?: string;
  hsl?: string;
  r?: number;
  g?: number;
  b?: number;
  h?: number;
  s?: number;
  l?: number;
  contrastWhite?: number;
  contrastDark?: number;
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => Math.round(n).toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;
  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case rn:
        h = 60 * (((gn - bn) / delta) % 6);
        break;
      case gn:
        h = 60 * ((bn - rn) / delta + 2);
        break;
      default:
        h = 60 * ((rn - gn) / delta + 4);
        break;
    }
  }
  if (h < 0) h += 360;
  return {
    h: Math.round(h),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  const sn = s / 100;
  const ln = l / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = ln - c / 2;

  let rp = 0;
  let gp = 0;
  let bp = 0;
  if (h < 60) [rp, gp, bp] = [c, x, 0];
  else if (h < 120) [rp, gp, bp] = [x, c, 0];
  else if (h < 180) [rp, gp, bp] = [0, c, x];
  else if (h < 240) [rp, gp, bp] = [0, x, c];
  else if (h < 300) [rp, gp, bp] = [x, 0, c];
  else [rp, gp, bp] = [c, 0, x];

  return {
    r: Math.round((rp + m) * 255),
    g: Math.round((gp + m) * 255),
    b: Math.round((bp + m) * 255),
  };
}

function relativeLuminance(r: number, g: number, b: number): number {
  const transform = (v: number) => {
    const srgb = v / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * transform(r) + 0.7152 * transform(g) + 0.0722 * transform(b);
}

function contrastRatio(lum1: number, lum2: number): number {
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function parseAndConvertColor(input: string): ColorConversionResult {
  const raw = input.trim();
  if (!raw) {
    return { valid: false, error: 'Enter a HEX (#2563EB), RGB (rgb(37, 99, 235)), or HSL (hsl(221, 83%, 53%)) color.' };
  }

  let r = 0;
  let g = 0;
  let b = 0;
  let detectedFormat: 'HEX' | 'RGB' | 'HSL' | undefined;

  // HEX (#RGB or #RRGGBB, with or without #)
  const hexMatch = raw.match(/^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
  if (hexMatch) {
    const digits = hexMatch[1];
    const full =
      digits.length === 3
        ? digits
            .split('')
            .map((c) => c + c)
            .join('')
        : digits;
    r = parseInt(full.slice(0, 2), 16);
    g = parseInt(full.slice(2, 4), 16);
    b = parseInt(full.slice(4, 6), 16);
    detectedFormat = 'HEX';
  }

  // RGB rgb(r, g, b)
  if (!detectedFormat) {
    const rgbMatch = raw.match(/^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/i);
    if (rgbMatch) {
      r = Number(rgbMatch[1]);
      g = Number(rgbMatch[2]);
      b = Number(rgbMatch[3]);
      if (r > 255 || g > 255 || b > 255) {
        return { valid: false, error: 'RGB channel values must each be between 0 and 255.' };
      }
      detectedFormat = 'RGB';
    }
  }

  // HSL hsl(h, s%, l%)
  if (!detectedFormat) {
    const hslMatch = raw.match(/^hsl\(\s*(\d{1,3})\s*,\s*(\d{1,3})%\s*,\s*(\d{1,3})%\s*\)$/i);
    if (hslMatch) {
      const h = Number(hslMatch[1]);
      const s = Number(hslMatch[2]);
      const l = Number(hslMatch[3]);
      if (h > 360 || s > 100 || l > 100) {
        return { valid: false, error: 'HSL requires Hue 0–360, Saturation 0–100%, and Lightness 0–100%.' };
      }
      const rgb = hslToRgb(h % 360, s, l);
      r = rgb.r;
      g = rgb.g;
      b = rgb.b;
      detectedFormat = 'HSL';
    }
  }

  if (!detectedFormat) {
    return {
      valid: false,
      error:
        'Unsupported color format. Use HEX (#2563EB or #06B), RGB (rgb(37, 99, 235)), or HSL (hsl(221, 83%, 53%)).',
    };
  }

  const hex = rgbToHex(r, g, b);
  const hslObj = rgbToHsl(r, g, b);
  const lum = relativeLuminance(r, g, b);
  const lumWhite = relativeLuminance(255, 255, 255);
  const lumDark = relativeLuminance(7, 20, 38); // #071426

  return {
    valid: true,
    detectedFormat,
    hex,
    rgb: `rgb(${r}, ${g}, ${b})`,
    hsl: `hsl(${hslObj.h}, ${hslObj.s}%, ${hslObj.l}%)`,
    r,
    g,
    b,
    h: hslObj.h,
    s: hslObj.s,
    l: hslObj.l,
    contrastWhite: contrastRatio(lum, lumWhite),
    contrastDark: contrastRatio(lum, lumDark),
  };
}
