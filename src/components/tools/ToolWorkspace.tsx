import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  RefreshCw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { ToolDefinition } from '../../data/tools';
import {
  COMMON_TIMEZONES,
  computeWebCryptoHashes,
  convertDateToTimestamp,
  convertTimestampToDate,
  decodeBase64Utf8,
  decodeUrlText,
  encodeBase64Utf8,
  encodeUrlText,
  formatCss,
  formatHtml,
  formatJavaScript,
  formatJson,
  generateUuids,
  getByteLength,
  minifyCode,
  minifyCss,
  minifyHtml,
  minifyJavaScript,
  parseAndConvertColor,
  runRegexTest,
  validateJson,
  type ByteStats,
  type HashAlgorithm,
  type HashResultMap,
  type IndentChoice,
  type ParsedUrlInfo,
  type TimestampUnit,
} from '../../utils/toolEngines';

function useCopyState() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = async (text: string, key = 'main') => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    }
  };

  return { copiedKey, copyText };
}

function downloadFile(content: string, filename: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function ErrorAlert({ message, detail }: { message: string; detail?: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-200"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
      <div className="min-w-0 flex-1 space-y-1 break-words">
        <p className="font-semibold">Validation Error: {message}</p>
        {detail && <p className="text-xs opacity-90">{detail}</p>}
      </div>
    </div>
  );
}

function StatsBar({ stats }: { stats: ByteStats }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-blue-100 bg-[#F4F8FF] px-4 py-2.5 text-xs font-medium text-[#172554] dark:border-slate-800 dark:bg-[#071426] dark:text-slate-200">
      <span className="tabular-nums">
        Original: <strong className="font-mono">{stats.originalBytes} B</strong>
      </span>
      <span className="tabular-nums">
        Minified: <strong className="font-mono">{stats.outputBytes} B</strong>
      </span>
      <span className="tabular-nums text-emerald-700 dark:text-emerald-400">
        Saved:{' '}
        <strong className="font-mono">
          {stats.savedBytes >= 0 ? `${stats.savedBytes} B (${stats.savedPercent}%)` : '0 B (0%)'}
        </strong>
      </span>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 1. JSON FORMATTER WORKSPACE
 * -------------------------------------------------------------------------- */
function JsonFormatterWorkspace({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState(tool.exampleInput);
  const [output, setOutput] = useState('');
  const [indent, setIndent] = useState<IndentChoice>('2');
  const [sortKeys, setSortKeys] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { copiedKey, copyText } = useCopyState();

  const runFormat = (mode: 'format' | 'minify' = 'format') => {
    const res = formatJson(input, mode === 'minify' ? 'minify' : indent, sortKeys);
    if (res.error) {
      const loc = res.line ? ` (Line ${res.line}, Column ${res.column})` : '';
      setError(`${res.error}${loc}`);
      setOutput('');
    } else {
      setError(null);
      setOutput(res.output ?? '');
    }
  };

  useEffect(() => {
    const res = formatJson(tool.exampleInput, '2', false);
    if (res.output) setOutput(res.output);
  }, [tool.exampleInput]);

  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
            <span>Indent</span>
            <select
              value={indent}
              onChange={(e) => setIndent(e.target.value as IndentChoice)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-[#172554] focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
            >
              <option value="2">2 Spaces</option>
              <option value="4">4 Spaces</option>
              <option value="tab">Tab</option>
            </select>
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={sortKeys}
              onChange={(e) => setSortKeys(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-[#2563EB]"
            />
            <span>Sort Keys A–Z</span>
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setInput(tool.exampleInput);
              setError(null);
              const res = formatJson(tool.exampleInput, indent, sortKeys);
              setOutput(res.output ?? '');
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-200"
          >
            Load Example
          </button>
          <button
            type="button"
            onClick={() => {
              setInput('');
              setOutput('');
              setError(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-red-300 hover:text-red-600 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-300"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </div>

      {error && <ErrorAlert message={error} />}

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="min-w-0 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <label htmlFor="json-input">Input JSON</label>
            <span className="shrink-0 font-mono tabular-nums">{getByteLength(input)} B</span>
          </div>
          <textarea
            id="json-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={12}
            spellCheck={false}
            placeholder='Paste JSON here, e.g. {"name": "RajTechBox"}'
            className="code-editor w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-[#F8FBFF] p-3.5 text-sm text-[#172554] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
          />
        </div>
        <div className="min-w-0 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <label htmlFor="json-output">Formatted Output</label>
            <span className="shrink-0 font-mono tabular-nums">{getByteLength(output)} B</span>
          </div>
          <textarea
            id="json-output"
            readOnly
            value={output}
            rows={12}
            spellCheck={false}
            placeholder="Formatted JSON output will appear here..."
            className="code-editor w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-[#172554] focus:outline-none dark:border-slate-700 dark:bg-[#081931] dark:text-cyan-100"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => runFormat('format')}
          className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          Format JSON
        </button>
        <button
          type="button"
          onClick={() => runFormat('minify')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#172554] transition hover:border-[#06B6D4] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
        >
          Minify JSON
        </button>
        <button
          type="button"
          disabled={!output}
          onClick={() => copyText(output)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#172554] transition hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
        >
          {copiedKey === 'main' ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
          {copiedKey === 'main' ? 'Copied' : 'Copy Output'}
        </button>
        <button
          type="button"
          disabled={!output}
          onClick={() => downloadFile(output, 'formatted.json', 'application/json')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-300"
        >
          <Download className="h-4 w-4" />
          Download .json
        </button>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 2. JSON VALIDATOR WORKSPACE
 * -------------------------------------------------------------------------- */
function JsonValidatorWorkspace({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState(tool.exampleInput);
  const [result, setResult] = useState(() => validateJson(tool.exampleInput));
  const { copiedKey, copyText } = useCopyState();

  const handleValidate = () => {
    setResult(validateJson(input));
  };

  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
          RFC 8259 Strict Syntax Check
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setInput(tool.exampleInput);
              setResult(validateJson(tool.exampleInput));
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-200"
          >
            Load Valid Example
          </button>
          <button
            type="button"
            onClick={() => {
              const broken = '{\n  "platform": "RajTechBox",\n  "valid": true,\n}';
              setInput(broken);
              setResult(validateJson(broken));
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-amber-500 hover:text-amber-600 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-200"
          >
            Test Error Detection
          </button>
          <button
            type="button"
            onClick={() => {
              setInput('');
              setResult({ valid: false, error: 'Enter JSON to validate.' });
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-red-600 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-300"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </div>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={10}
        spellCheck={false}
        placeholder="Paste JSON document to validate..."
        className="code-editor w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-[#F8FBFF] p-3.5 text-sm text-[#172554] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
      />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleValidate}
          className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          Validate JSON
        </button>
        {result.valid && result.formatted && (
          <button
            type="button"
            onClick={() => copyText(result.formatted ?? '')}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#172554] transition hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
          >
            {copiedKey === 'main' ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
            {copiedKey === 'main' ? 'Copied Formatted JSON' : 'Copy Formatted JSON'}
          </button>
        )}
      </div>

      {result.valid ? (
        <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            Valid JSON Document
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {[
              { label: 'Root Type', value: result.rootType },
              { label: 'Object Keys', value: result.keyCount },
              { label: 'Array Items', value: result.arrayItems },
              { label: 'Max Depth', value: result.maxDepth },
              { label: 'Payload Size', value: `${result.byteSize} B` },
            ].map((item) => (
              <div
                key={item.label}
                className="min-w-0 rounded-lg bg-white/90 px-3 py-2 dark:bg-[#0D1E38]"
              >
                <div className="text-xs text-slate-500 dark:text-slate-400">{item.label}</div>
                <div className="mt-0.5 break-words font-mono text-sm font-semibold tabular-nums text-[#172554] dark:text-white">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <ErrorAlert
          message={result.error ?? 'Invalid JSON syntax.'}
          detail={
            result.line
              ? `Detected near Line ${result.line}, Column ${result.column}. Check for trailing commas, missing quotes, or unmatched braces.`
              : undefined
          }
        />
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 3, 4, 5. HTML / CSS / JAVASCRIPT FORMATTER WORKSPACE
 * -------------------------------------------------------------------------- */
function CodeFormatterWorkspace({
  tool,
  language,
}: {
  tool: ToolDefinition;
  language: 'html' | 'css' | 'javascript';
}) {
  const [input, setInput] = useState(tool.exampleInput);
  const [output, setOutput] = useState('');
  const [indent, setIndent] = useState<IndentChoice>('2');
  const [error, setError] = useState<string | null>(null);
  const { copiedKey, copyText } = useCopyState();

  const ext = language === 'javascript' ? 'js' : language;
  const label = language === 'javascript' ? 'JavaScript' : language.toUpperCase();

  const run = (src = input, ind = indent) => {
    const res =
      language === 'html'
        ? formatHtml(src, ind)
        : language === 'css'
          ? formatCss(src, ind)
          : formatJavaScript(src, ind);
    if (res.error) {
      setError(res.error);
      setOutput('');
    } else {
      setError(null);
      setOutput(res.output ?? '');
    }
  };

  useEffect(() => {
    setInput(tool.exampleInput);
    run(tool.exampleInput, '2');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tool.slug]);

  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
          <span>Indentation</span>
          <select
            value={indent}
            onChange={(e) => setIndent(e.target.value as IndentChoice)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-[#172554] focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
          >
            <option value="2">2 Spaces</option>
            <option value="4">4 Spaces</option>
            <option value="tab">Tab</option>
          </select>
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setInput(tool.exampleInput);
              run(tool.exampleInput, indent);
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-200"
          >
            Load Example
          </button>
          <button
            type="button"
            onClick={() => {
              setInput('');
              setOutput('');
              setError(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:text-red-600 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-300"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </div>

      {error && <ErrorAlert message={error} />}

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="min-w-0 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span>Input {label}</span>
            <span className="shrink-0 font-mono tabular-nums">{getByteLength(input)} B</span>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={12}
            spellCheck={false}
            placeholder={`Paste unformatted ${label} code here...`}
            className="code-editor w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-[#F8FBFF] p-3.5 text-sm text-[#172554] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
          />
        </div>
        <div className="min-w-0 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span>Formatted {label}</span>
            <span className="shrink-0 font-mono tabular-nums">{getByteLength(output)} B</span>
          </div>
          <textarea
            readOnly
            value={output}
            rows={12}
            spellCheck={false}
            placeholder="Formatted code output..."
            className="code-editor w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-[#172554] focus:outline-none dark:border-slate-700 dark:bg-[#081931] dark:text-cyan-100"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => run(input, indent)}
          className="rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          Format {label}
        </button>
        <button
          type="button"
          disabled={!output}
          onClick={() => copyText(output)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#172554] transition hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
        >
          {copiedKey === 'main' ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
          {copiedKey === 'main' ? 'Copied' : 'Copy Output'}
        </button>
        <button
          type="button"
          disabled={!output}
          onClick={() => downloadFile(output, `formatted.${ext}`)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-300"
        >
          <Download className="h-4 w-4" />
          Download .{ext}
        </button>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 6, 7, 8, 9. CODE / HTML / CSS / JS MINIFIER WORKSPACE
 * -------------------------------------------------------------------------- */
const MINIFIER_EXAMPLES: Record<'html' | 'css' | 'javascript' | 'json', string> = {
  html: `<!-- Hero Section -->\n<section class="hero">\n  <h1>RajTechBox.online</h1>\n  <p>Build Smarter. Test Faster.</p>\n</section>`,
  css: `/* Primary Button */\n.btn-primary {\n  background-color: #2563EB;\n  color: #FFFFFF;\n  padding: 12px 24px;\n  border-radius: 12px;\n}`,
  javascript: `// Compute total price\nfunction calculateTotal(items) {\n  const sum = items.reduce((acc, item) => acc + item.price, 0);\n  return Number(sum.toFixed(2));\n}`,
  json: `{\n  "platform": "RajTechBox.online",\n  "tools": 18,\n  "clientSide": true\n}`,
};

function CodeMinifierWorkspace({
  tool,
  fixedLanguage,
}: {
  tool: ToolDefinition;
  fixedLanguage?: 'html' | 'css' | 'javascript';
}) {
  const [language, setLanguage] = useState<'html' | 'css' | 'javascript' | 'json'>(
    fixedLanguage ?? 'css',
  );
  const [removeHtmlComments, setRemoveHtmlComments] = useState(true);
  const [input, setInput] = useState(tool.exampleInput);
  const [output, setOutput] = useState('');
  const [stats, setStats] = useState<ByteStats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { copiedKey, copyText } = useCopyState();

  const activeLang = fixedLanguage ?? language;
  const ext = activeLang === 'javascript' ? 'min.js' : `min.${activeLang}`;

  const runMinify = (src = input, lang = activeLang, stripComments = removeHtmlComments) => {
    const res =
      lang === 'html'
        ? minifyHtml(src, stripComments)
        : lang === 'css'
          ? minifyCss(src)
          : lang === 'javascript'
            ? minifyJavaScript(src)
            : minifyCode('json', src);

    if (res.error) {
      setError(res.error);
      setOutput('');
      setStats(null);
    } else {
      setError(null);
      setOutput(res.output ?? '');
      setStats(res.stats ?? null);
    }
  };

  useEffect(() => {
    const initialLang = fixedLanguage ?? 'css';
    setLanguage(initialLang);
    setInput(tool.exampleInput);
    runMinify(tool.exampleInput, initialLang, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tool.slug]);

  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          {!fixedLanguage && (
            <div className="flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-[#F4F8FF] p-1 dark:border-slate-700 dark:bg-[#071426]">
              {(['html', 'css', 'javascript', 'json'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => {
                    setLanguage(lang);
                    setInput(MINIFIER_EXAMPLES[lang]);
                    runMinify(MINIFIER_EXAMPLES[lang], lang, removeHtmlComments);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase transition ${
                    language === lang
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#172554] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {lang === 'javascript' ? 'JS' : lang}
                </button>
              ))}
            </div>
          )}
          {activeLang === 'html' && (
            <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={removeHtmlComments}
                onChange={(e) => setRemoveHtmlComments(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-[#2563EB]"
              />
              <span>Strip HTML comments</span>
            </label>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const ex = fixedLanguage ? tool.exampleInput : MINIFIER_EXAMPLES[activeLang];
              setInput(ex);
              runMinify(ex, activeLang, removeHtmlComments);
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-200"
          >
            Load Example
          </button>
          <button
            type="button"
            onClick={() => {
              setInput('');
              setOutput('');
              setStats(null);
              setError(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:text-red-600 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-300"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </div>

      {error && <ErrorAlert message={error} />}
      {stats && <StatsBar stats={stats} />}

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="min-w-0 space-y-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            Source {activeLang.toUpperCase()}
          </span>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={11}
            spellCheck={false}
            placeholder={`Paste ${activeLang.toUpperCase()} code to minify...`}
            className="code-editor w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-[#F8FBFF] p-3.5 text-sm text-[#172554] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
          />
        </div>
        <div className="min-w-0 space-y-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            Minified Output
          </span>
          <textarea
            readOnly
            value={output}
            rows={11}
            spellCheck={false}
            placeholder="Minified code will appear here..."
            className="code-editor w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-[#172554] focus:outline-none dark:border-slate-700 dark:bg-[#081931] dark:text-cyan-100"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => runMinify(input, activeLang, removeHtmlComments)}
          className="rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          Minify {activeLang === 'javascript' ? 'JavaScript' : activeLang.toUpperCase()}
        </button>
        <button
          type="button"
          disabled={!output}
          onClick={() => copyText(output)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#172554] transition hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
        >
          {copiedKey === 'main' ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
          {copiedKey === 'main' ? 'Copied' : 'Copy Minified'}
        </button>
        <button
          type="button"
          disabled={!output}
          onClick={() => downloadFile(output, `output.${ext}`)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-300"
        >
          <Download className="h-4 w-4" />
          Download .{ext}
        </button>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 10 & 11. BASE64 ENCODER & DECODER WORKSPACE
 * -------------------------------------------------------------------------- */
function Base64Workspace({ tool, mode }: { tool: ToolDefinition; mode: 'encode' | 'decode' }) {
  const [input, setInput] = useState(tool.exampleInput);
  const [urlSafe, setUrlSafe] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { copiedKey, copyText } = useCopyState();

  const run = (src = input, safe = urlSafe) => {
    const res = mode === 'encode' ? encodeBase64Utf8(src, safe) : decodeBase64Utf8(src);
    if (res.error) {
      setError(res.error);
      setOutput('');
    } else {
      setError(null);
      setOutput(res.output ?? '');
    }
  };

  useEffect(() => {
    setInput(tool.exampleInput);
    run(tool.exampleInput, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tool.slug]);

  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {mode === 'encode' ? (
          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={urlSafe}
              onChange={(e) => {
                setUrlSafe(e.target.checked);
                if (input) run(input, e.target.checked);
              }}
              className="h-4 w-4 shrink-0 rounded border-slate-300 accent-[#2563EB]"
            />
            <span>URL-Safe Base64 (RFC 4648 — replaces + / with - _ and omits =)</span>
          </label>
        ) : (
          <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
            Supports UTF-8 Unicode, standard Base64, and URL-safe Base64 automatically
          </span>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setInput(tool.exampleInput);
              run(tool.exampleInput, urlSafe);
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-200"
          >
            Load Example
          </button>
          <button
            type="button"
            onClick={() => {
              setInput('');
              setOutput('');
              setError(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:text-red-600 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-300"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </div>

      {error && <ErrorAlert message={error} />}

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="min-w-0 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span>{mode === 'encode' ? 'Plain UTF-8 Text' : 'Base64 Input'}</span>
            <span className="shrink-0 font-mono tabular-nums">{getByteLength(input)} B</span>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={9}
            spellCheck={false}
            placeholder={
              mode === 'encode'
                ? 'Enter text, JSON, or Unicode characters to encode...'
                : 'Paste Base64 string to decode...'
            }
            className="code-editor w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-[#F8FBFF] p-3.5 text-sm text-[#172554] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
          />
        </div>
        <div className="min-w-0 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span>{mode === 'encode' ? 'Base64 Output' : 'Decoded UTF-8 Text'}</span>
            <span className="shrink-0 font-mono tabular-nums">{getByteLength(output)} B</span>
          </div>
          <textarea
            readOnly
            value={output}
            rows={9}
            spellCheck={false}
            placeholder="Result will appear here..."
            className="code-editor w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-[#172554] focus:outline-none dark:border-slate-700 dark:bg-[#081931] dark:text-cyan-100"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => run(input, urlSafe)}
          className="rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          {mode === 'encode' ? 'Encode to Base64' : 'Decode Base64'}
        </button>
        <button
          type="button"
          disabled={!output}
          onClick={() => copyText(output)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#172554] transition hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
        >
          {copiedKey === 'main' ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
          {copiedKey === 'main' ? 'Copied' : 'Copy Output'}
        </button>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 12 & 13. URL ENCODER & DECODER WORKSPACE
 * -------------------------------------------------------------------------- */
function UrlWorkspace({ tool, mode }: { tool: ToolDefinition; mode: 'encode' | 'decode' }) {
  const [input, setInput] = useState(tool.exampleInput);
  const [encodeMode, setEncodeMode] = useState<'component' | 'full'>('component');
  const [spacePlus, setSpacePlus] = useState(false);
  const [output, setOutput] = useState('');
  const [parsed, setParsed] = useState<ParsedUrlInfo | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const { copiedKey, copyText } = useCopyState();

  const run = (src = input, em = encodeMode, sp = spacePlus) => {
    if (mode === 'encode') {
      const res = encodeUrlText(src, em, sp);
      if (res.error) {
        setError(res.error);
        setOutput('');
      } else {
        setError(null);
        setOutput(res.output ?? '');
      }
      setParsed(undefined);
    } else {
      const res = decodeUrlText(src, sp);
      if (res.error) {
        setError(res.error);
        setOutput('');
        setParsed(undefined);
      } else {
        setError(null);
        setOutput(res.output ?? '');
        setParsed(res.parsed);
      }
    }
  };

  useEffect(() => {
    setInput(tool.exampleInput);
    run(tool.exampleInput, 'component', false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tool.slug]);

  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-3 sm:gap-4">
          {mode === 'encode' && (
            <div className="flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-[#F4F8FF] p-1 dark:border-slate-700 dark:bg-[#071426]">
              <button
                type="button"
                onClick={() => {
                  setEncodeMode('component');
                  if (input) run(input, 'component', spacePlus);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  encodeMode === 'component'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Component (encodeURIComponent)
              </button>
              <button
                type="button"
                onClick={() => {
                  setEncodeMode('full');
                  if (input) run(input, 'full', spacePlus);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  encodeMode === 'full'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Full URL (encodeURI)
              </button>
            </div>
          )}
          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={spacePlus}
              onChange={(e) => {
                setSpacePlus(e.target.checked);
                if (input) run(input, encodeMode, e.target.checked);
              }}
              className="h-4 w-4 rounded border-slate-300 accent-[#2563EB]"
            />
            <span>{mode === 'encode' ? 'Encode spaces as "+"' : 'Decode "+" as space'}</span>
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setInput(tool.exampleInput);
              run(tool.exampleInput, encodeMode, spacePlus);
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-200"
          >
            Load Example
          </button>
          <button
            type="button"
            onClick={() => {
              setInput('');
              setOutput('');
              setParsed(undefined);
              setError(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:text-red-600 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-300"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </div>

      {error && <ErrorAlert message={error} />}

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="min-w-0 space-y-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            {mode === 'encode' ? 'Unencoded URL / Text' : 'Encoded URL Input'}
          </span>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={7}
            spellCheck={false}
            className="code-editor w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-[#F8FBFF] p-3.5 text-sm text-[#172554] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
          />
        </div>
        <div className="min-w-0 space-y-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            {mode === 'encode' ? 'Encoded Output' : 'Decoded Output'}
          </span>
          <textarea
            readOnly
            value={output}
            rows={7}
            spellCheck={false}
            className="code-editor w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-[#172554] focus:outline-none dark:border-slate-700 dark:bg-[#081931] dark:text-cyan-100"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => run(input, encodeMode, spacePlus)}
          className="rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          {mode === 'encode' ? 'Encode URL' : 'Decode URL'}
        </button>
        <button
          type="button"
          disabled={!output}
          onClick={() => copyText(output)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#172554] transition hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
        >
          {copiedKey === 'main' ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
          {copiedKey === 'main' ? 'Copied' : 'Copy Output'}
        </button>
      </div>

      {parsed && (
        <div className="min-w-0 rounded-xl border border-slate-200 bg-[#F8FBFF] p-4 dark:border-slate-800 dark:bg-[#071426]">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#06B6D4]">
            Parsed URL Components
          </h3>
          <div className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
            <div className="min-w-0">
              <span className="text-xs text-slate-500 dark:text-slate-400">Host</span>
              <p className="break-all font-mono text-xs font-semibold text-[#172554] dark:text-white">{parsed.host}</p>
            </div>
            <div className="min-w-0">
              <span className="text-xs text-slate-500 dark:text-slate-400">Pathname</span>
              <p className="break-all font-mono text-xs font-semibold text-[#172554] dark:text-white">{parsed.pathname}</p>
            </div>
            <div className="min-w-0">
              <span className="text-xs text-slate-500 dark:text-slate-400">Protocol</span>
              <p className="break-all font-mono text-xs font-semibold text-[#172554] dark:text-white">{parsed.protocol}</p>
            </div>
          </div>
          {parsed.params.length > 0 && (
            <div className="mt-3 w-full max-w-full overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    <th className="py-1.5 pr-4 font-semibold">Query Parameter</th>
                    <th className="py-1.5 font-semibold">Decoded Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 font-mono dark:divide-slate-800">
                  {parsed.params.map((p, i) => (
                    <tr key={`${p.key}-${i}`}>
                      <td className="py-1.5 pr-4 font-semibold text-[#2563EB] dark:text-[#06B6D4]">{p.key}</td>
                      <td className="break-all py-1.5 text-[#172554] dark:text-slate-200">{p.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 14. UUID GENERATOR WORKSPACE
 * -------------------------------------------------------------------------- */
function UuidGeneratorWorkspace() {
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [noHyphens, setNoHyphens] = useState(false);
  const [urnPrefix, setUrnPrefix] = useState(false);
  const [uuids, setUuids] = useState<string[]>(() => generateUuids({ count: 5 }));
  const { copiedKey, copyText } = useCopyState();

  const regenerate = (
    c = count,
    u = uppercase,
    nh = noHyphens,
    urn = urnPrefix,
  ) => {
    setUuids(generateUuids({ count: c, uppercase: u, noHyphens: nh, urnPrefix: urn }));
  };

  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-[#F8FBFF] p-4 dark:border-slate-800 dark:bg-[#071426]">
        <label className="flex items-center gap-2 text-sm font-medium text-[#172554] dark:text-slate-200">
          <span>Quantity (1–100)</span>
          <input
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(e) => setCount(Math.max(1, Math.min(100, Number(e.target.value) || 1)))}
            className="w-20 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-sm tabular-nums text-[#172554] focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#0D1E38] dark:text-white"
          />
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={uppercase}
            onChange={(e) => {
              setUppercase(e.target.checked);
              regenerate(count, e.target.checked, noHyphens, urnPrefix);
            }}
            className="h-4 w-4 accent-[#2563EB]"
          />
          <span>Uppercase</span>
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={noHyphens}
            onChange={(e) => {
              setNoHyphens(e.target.checked);
              regenerate(count, uppercase, e.target.checked, urnPrefix);
            }}
            className="h-4 w-4 accent-[#2563EB]"
          />
          <span>Remove Hyphens</span>
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={urnPrefix}
            onChange={(e) => {
              setUrnPrefix(e.target.checked);
              regenerate(count, uppercase, noHyphens, e.target.checked);
            }}
            className="h-4 w-4 accent-[#2563EB]"
          />
          <span>URN Prefix</span>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => regenerate()}
          className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <RefreshCw className="h-4 w-4" />
          Generate UUID v4
        </button>
        <button
          type="button"
          onClick={() => copyText(uuids.join('\n'), 'all')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#172554] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
        >
          {copiedKey === 'all' ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
          {copiedKey === 'all' ? 'Copied All' : 'Copy All'}
        </button>
        <button
          type="button"
          onClick={() => downloadFile(uuids.join('\n'), 'uuids.txt')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-300"
        >
          <Download className="h-4 w-4" />
          Download .txt
        </button>
        <button
          type="button"
          onClick={() => setUuids([])}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-red-600 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-300"
        >
          <Trash2 className="h-4 w-4" />
          Clear
        </button>
      </div>

      {uuids.length > 0 ? (
        <div className="divide-y divide-slate-200/80 overflow-hidden rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#071426]">
          {uuids.map((id, index) => (
            <div
              key={`${id}-${index}`}
              className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[#F4F8FF] dark:hover:bg-[#0D1E38]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="w-6 shrink-0 font-mono text-xs tabular-nums text-slate-400">
                  {index + 1}.
                </span>
                <code className="truncate font-mono text-sm font-medium text-[#172554] dark:text-cyan-100">
                  {id}
                </code>
              </div>
              <button
                type="button"
                onClick={() => copyText(id, `uuid-${index}`)}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:text-slate-300"
              >
                {copiedKey === `uuid-${index}` ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
          List cleared. Click <strong>Generate UUID v4</strong> to create fresh identifiers.
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 15. REGEX TESTER WORKSPACE
 * -------------------------------------------------------------------------- */
const REGEX_PRESETS = [
  {
    label: 'Email Address',
    pattern: '([a-zA-Z0-9._-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})',
    flags: 'g',
    sample: 'Reach us at rajtoolboxofficial@gmail.com or developer@rajtechbox.online for feedback.',
  },
  {
    label: 'Hex Color',
    pattern: '#(?:[0-9a-fA-F]{3}){1,2}\\b',
    flags: 'gi',
    sample: 'Theme palette: #2563EB, #06B6D4, #7C3AED, and light #F4F8FF.',
  },
  {
    label: 'ISO Date',
    pattern: '(\\d{4})-(\\d{2})-(\\d{2})',
    flags: 'g',
    sample: 'Release dates: 2026-12-12 and next milestone 2027-01-15.',
  },
  {
    label: 'URLs',
    pattern: 'https?:\\/\\/[\\w.-]+(?:\\/[\\w\\-._~:/?#[\\]@!$&\'()*+,;=]*)?',
    flags: 'gi',
    sample: 'Visit https://rajtechbox.online/tools or https://rajtoolbox.com/ anytime.',
  },
];

function RegexTesterWorkspace() {
  const [pattern, setPattern] = useState(REGEX_PRESETS[0].pattern);
  const [flags, setFlags] = useState('g');
  const [testText, setTestText] = useState(REGEX_PRESETS[0].sample);
  const { copiedKey, copyText } = useCopyState();

  const toggleFlag = (flag: string) => {
    setFlags((prev) => (prev.includes(flag) ? prev.replace(flag, '') : prev + flag));
  };

  const result = useMemo(() => runRegexTest(pattern, flags, testText), [pattern, flags, testText]);

  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Presets:</span>
          {REGEX_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setPattern(preset.pattern);
                setFlags(preset.flags);
                setTestText(preset.sample);
              }}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-200"
            >
              {preset.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setPattern('');
            setTestText('');
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-red-600 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-300"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Clear
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-[1fr_auto]">
        <div className="flex w-full min-w-0 items-center rounded-xl border border-slate-200 bg-[#F8FBFF] px-3 focus-within:border-[#2563EB] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#071426]">
          <span className="shrink-0 font-mono text-base text-slate-400">/</span>
          <input
            type="text"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            spellCheck={false}
            placeholder="Enter regular expression pattern..."
            className="w-full min-w-0 flex-1 bg-transparent px-2 py-2.5 font-mono text-sm text-[#172554] focus:outline-none dark:text-white"
          />
          <span className="shrink-0 font-mono text-base text-slate-400">/{flags}</span>
        </div>

        <div className="flex w-fit max-w-full flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F4F8FF] p-1 dark:border-slate-700 dark:bg-[#071426]">
          {[
            { f: 'g', title: 'Global' },
            { f: 'i', title: 'Ignore Case' },
            { f: 'm', title: 'Multiline' },
            { f: 's', title: 'DotAll' },
            { f: 'u', title: 'Unicode' },
          ].map((item) => {
            const active = flags.includes(item.f);
            return (
              <button
                key={item.f}
                type="button"
                title={item.title}
                onClick={() => toggleFlag(item.f)}
                className={`h-8 w-8 rounded-lg font-mono text-xs font-bold transition ${
                  active
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-[#0D1E38]'
                }`}
              >
                {item.f}
              </button>
            );
          })}
        </div>
      </div>

      {!result.valid && (
        <ErrorAlert message={result.error ?? 'Invalid regular expression.'} detail={result.explanation} />
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="min-w-0 space-y-2">
          <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            Test String
          </label>
          <textarea
            value={testText}
            onChange={(e) => setTestText(e.target.value)}
            rows={7}
            spellCheck={false}
            placeholder="Enter sample text to test matches against..."
            className="code-editor w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-[#F8FBFF] p-3.5 text-sm text-[#172554] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
          />
        </div>
        <div className="min-w-0 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span>Highlighted Match Preview</span>
            <span className="shrink-0 font-mono tabular-nums text-[#2563EB] dark:text-[#06B6D4]">
              {result.matches.length} {result.matches.length === 1 ? 'match' : 'matches'}
            </span>
          </div>
          <div className="min-h-[178px] w-full max-w-full min-w-0 overflow-x-auto whitespace-pre-wrap [overflow-wrap:anywhere] rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-sm text-[#172554] dark:border-slate-700 dark:bg-[#081931] dark:text-slate-200">
            {result.segments.length === 0 ? (
              <span className="text-slate-400">Matches will highlight here live...</span>
            ) : (
              result.segments.map((seg, i) =>
                seg.isMatch ? (
                  <mark
                    key={i}
                    className="rounded bg-[#2563EB]/20 px-0.5 text-[#172554] ring-1 ring-[#2563EB]/40 dark:bg-[#06B6D4]/30 dark:text-white dark:ring-[#06B6D4]/60"
                  >
                    {seg.text}
                  </mark>
                ) : (
                  <span key={i}>{seg.text}</span>
                ),
              )
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!pattern}
          onClick={() => copyText(`/${pattern}/${flags}`, 'regex')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#172554] hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
        >
          {copiedKey === 'regex' ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
          {copiedKey === 'regex' ? 'Copied Pattern' : 'Copy Regex Literal'}
        </button>
      </div>

      {result.valid && result.matches.length > 0 && (
        <div className="w-full max-w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F4F8FF] text-slate-600 dark:bg-[#071426] dark:text-slate-300">
              <tr>
                <th className="px-4 py-2.5 font-semibold">#</th>
                <th className="px-4 py-2.5 font-semibold">Matched Text</th>
                <th className="px-4 py-2.5 font-semibold">Index Range</th>
                <th className="px-4 py-2.5 font-semibold">Capture Groups</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 bg-white font-mono dark:divide-slate-800 dark:bg-[#0D1E38]">
              {result.matches.map((m, i) => (
                <tr key={i}>
                  <td className="px-4 py-2 tabular-nums text-slate-400">{i + 1}</td>
                  <td className="px-4 py-2 font-semibold text-[#2563EB] dark:text-[#06B6D4]">{m.match || '(empty)'}</td>
                  <td className="px-4 py-2 tabular-nums text-slate-600 dark:text-slate-300">
                    {m.index}–{m.end}
                  </td>
                  <td className="px-4 py-2 text-slate-700 dark:text-slate-200">
                    {m.groups.length > 0
                      ? m.groups.map((g, gi) => `$${gi + 1}: "${g}"`).join(' · ')
                      : 'None'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 16. TIMESTAMP CONVERTER WORKSPACE
 * -------------------------------------------------------------------------- */
function TimestampConverterWorkspace() {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [timestampInput, setTimestampInput] = useState(() => String(Math.floor(Date.now() / 1000)));
  const [unit, setUnit] = useState<TimestampUnit>('auto');
  const [timezone, setTimezone] = useState('LOCAL');
  const [dateInput, setDateInput] = useState(() => new Date().toISOString().slice(0, 19));
  const [treatAsUtc, setTreatAsUtc] = useState(true);
  const { copiedKey, copyText } = useCopyState();

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const converted = useMemo(
    () => convertTimestampToDate(timestampInput, unit, timezone),
    [timestampInput, unit, timezone],
  );

  const reverseConverted = useMemo(
    () => convertDateToTimestamp(dateInput, treatAsUtc),
    [dateInput, treatAsUtc],
  );

  const currentSec = Math.floor(nowMs / 1000);

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* Live Unix Clock Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-blue-200/80 bg-[#F4F8FF] p-4 dark:border-slate-800 dark:bg-[#071426]">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/20 dark:text-[#06B6D4]">
            <Clock className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Live Current Unix Epoch
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-sm font-bold tabular-nums text-[#172554] dark:text-white">
              <span>{currentSec} s</span>
              <span className="text-slate-400">·</span>
              <span className="text-[#2563EB] dark:text-[#06B6D4]">{nowMs} ms</span>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setTimestampInput(String(unit === 'milliseconds' ? nowMs : currentSec));
          }}
          className="rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
        >
          Use Current Time
        </button>
      </div>

      {/* Unix -> Human Date */}
      <div className="min-w-0 space-y-4">
        <h3 className="text-base font-bold text-[#172554] dark:text-white">
          Unix Timestamp to Human-Readable Date
        </h3>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="min-w-0 space-y-1.5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              Unix Timestamp
            </label>
            <input
              type="text"
              value={timestampInput}
              onChange={(e) => setTimestampInput(e.target.value)}
              placeholder="e.g. 1735689600"
              className="w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#172554] focus:border-[#2563EB] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#071426] dark:text-white"
            />
          </div>
          <div className="min-w-0 space-y-1.5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              Input Unit
            </label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value as TimestampUnit)}
              className="w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#172554] focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#071426] dark:text-white"
            >
              <option value="auto">Auto-Detect (10d = s, 13d = ms)</option>
              <option value="seconds">Seconds (10-digit Unix)</option>
              <option value="milliseconds">Milliseconds (13-digit JS)</option>
            </select>
          </div>
          <div className="min-w-0 space-y-1.5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              Target Timezone
            </label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#172554] focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#071426] dark:text-white"
            >
              {COMMON_TIMEZONES.map((tz) => (
                <option key={tz.value} value={tz.value}>
                  {tz.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setTimestampInput('1735689600');
              setUnit('seconds');
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-200"
          >
            Example (Seconds)
          </button>
          <button
            type="button"
            onClick={() => {
              setTimestampInput('1735689600000');
              setUnit('milliseconds');
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-200"
          >
            Example (Milliseconds)
          </button>
          <button
            type="button"
            onClick={() => setTimestampInput('')}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-red-600 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-300"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>

        {!converted.valid ? (
          <ErrorAlert message={converted.error ?? 'Invalid timestamp.'} />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: `Selected Timezone (${converted.resolvedTimezone})`, value: converted.selectedZoneFormatted, key: 'tz' },
              { label: 'UTC Formatted', value: converted.utcFormatted, key: 'utc' },
              { label: 'ISO 8601 (UTC)', value: converted.isoUtc, key: 'iso' },
              {
                label: `Unix Values (Interpreted as ${converted.detectedUnit})`,
                value: `${converted.seconds} s  |  ${converted.milliseconds} ms`,
                key: 'unix',
              },
            ].map((row) => (
              <div
                key={row.key}
                className="flex min-w-0 items-start justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-[#071426]"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-slate-500 dark:text-slate-400">{row.label}</div>
                  <div className="mt-1 break-all font-mono text-sm font-semibold tabular-nums text-[#172554] dark:text-cyan-100">
                    {row.value}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(row.value ?? '', row.key)}
                  className="shrink-0 rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:text-slate-300"
                  aria-label={`Copy ${row.label}`}
                >
                  {copiedKey === row.key ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            ))}
          </div>
        )}
        {converted.valid && converted.relativeTime && (
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Relative offset: <span className="font-semibold text-[#2563EB] dark:text-[#06B6D4]">{converted.relativeTime}</span>
          </p>
        )}
      </div>

      {/* Date -> Unix */}
      <div className="min-w-0 space-y-3 border-t border-slate-200 pt-5 dark:border-slate-800">
        <h3 className="text-base font-bold text-[#172554] dark:text-white">
          Date & Time to Unix Timestamp
        </h3>
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="datetime-local"
            step="1"
            value={dateInput}
            onChange={(e) => setDateInput(e.target.value)}
            className="w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2.5 font-mono text-sm text-[#172554] focus:border-[#2563EB] focus:outline-none sm:w-auto dark:border-slate-700 dark:bg-[#071426] dark:text-white"
          />
          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={treatAsUtc}
              onChange={(e) => setTreatAsUtc(e.target.checked)}
              className="h-4 w-4 accent-[#2563EB]"
            />
            <span>Interpret input as UTC</span>
          </label>
        </div>
        {reverseConverted.valid ? (
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <button
              type="button"
              onClick={() => copyText(String(reverseConverted.seconds), 'rev-s')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2 font-mono text-xs font-semibold tabular-nums text-[#172554] hover:border-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-white"
            >
              <span>Seconds: {reverseConverted.seconds}</span>
              {copiedKey === 'rev-s' ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5 text-slate-400" />}
            </button>
            <button
              type="button"
              onClick={() => copyText(String(reverseConverted.milliseconds), 'rev-ms')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2 font-mono text-xs font-semibold tabular-nums text-[#172554] hover:border-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-white"
            >
              <span>Milliseconds: {reverseConverted.milliseconds}</span>
              {copiedKey === 'rev-ms' ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5 text-slate-400" />}
            </button>
          </div>
        ) : (
          <ErrorAlert message={reverseConverted.error ?? 'Invalid date.'} />
        )}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 17. HASH GENERATOR WORKSPACE (WEB CRYPTO API)
 * -------------------------------------------------------------------------- */
function HashGeneratorWorkspace({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState(tool.exampleInput);
  const [uppercase, setUppercase] = useState(false);
  const [verifyHash, setVerifyHash] = useState('');
  const [hashes, setHashes] = useState<HashResultMap | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { copiedKey, copyText } = useCopyState();

  const compute = async (text: string, upper: boolean) => {
    const res = await computeWebCryptoHashes(text, upper);
    if (res.error) {
      setError(res.error);
      setHashes(null);
    } else {
      setError(null);
      setHashes(res.hashes ?? null);
    }
  };

  useEffect(() => {
    void compute(input, uppercase);
  }, [input, uppercase]);

  const normalizedVerify = verifyHash.trim().toLowerCase();
  const matchedAlgo = useMemo(() => {
    if (!normalizedVerify || !hashes) return null;
    for (const [algo, digest] of Object.entries(hashes)) {
      if (digest.toLowerCase() === normalizedVerify) return algo;
    }
    return null;
  }, [hashes, normalizedVerify]);

  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={uppercase}
            onChange={(e) => setUppercase(e.target.checked)}
            className="h-4 w-4 shrink-0 accent-[#2563EB]"
          />
          <span>Uppercase Hex Output</span>
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setInput(tool.exampleInput)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-200"
          >
            Load Example
          </button>
          <button
            type="button"
            onClick={() => {
              setInput('');
              setVerifyHash('');
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-red-600 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-300"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
          <span>Input Text (Hashed locally via Web Crypto SubtleCrypto)</span>
          <span className="shrink-0 font-mono tabular-nums">{getByteLength(input)} B</span>
        </div>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={4}
          spellCheck={false}
          placeholder="Type or paste text to hash with SHA-256, SHA-512, SHA-384, and SHA-1..."
          className="code-editor w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-[#F8FBFF] p-3.5 text-sm text-[#172554] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#071426] dark:text-slate-100"
        />
      </div>

      {error && <ErrorAlert message={error} />}

      {hashes && (
        <div className="space-y-2.5">
          {(['SHA-256', 'SHA-512', 'SHA-384', 'SHA-1'] as HashAlgorithm[]).map((algo) => (
            <div
              key={algo}
              className="flex min-w-0 flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-[#071426]"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#2563EB] dark:text-[#06B6D4]">
                  <span>{algo}</span>
                  {algo === 'SHA-1' && (
                    <span className="font-normal text-slate-500 dark:text-slate-400">
                      · Legacy compatibility only
                    </span>
                  )}
                </div>
                <code className="mt-1 block break-all font-mono text-xs text-[#172554] dark:text-slate-200">
                  {hashes[algo]}
                </code>
              </div>
              <button
                type="button"
                onClick={() => copyText(hashes[algo], algo)}
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-[#2563EB] hover:text-[#2563EB] sm:self-center dark:border-slate-700 dark:text-slate-300"
              >
                {copiedKey === algo ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedKey === algo ? 'Copied' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Optional checksum compare */}
      <div className="space-y-2 rounded-xl border border-slate-200 bg-[#F8FBFF] p-4 dark:border-slate-800 dark:bg-[#071426]">
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
          Verify Expected Checksum (Optional)
        </label>
        <input
          type="text"
          value={verifyHash}
          onChange={(e) => setVerifyHash(e.target.value)}
          placeholder="Paste a SHA-256 / SHA-512 / SHA-384 / SHA-1 hex digest to compare..."
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 font-mono text-xs text-[#172554] focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#0D1E38] dark:text-white"
        />
        {normalizedVerify && (
          <p
            className={`text-xs font-semibold ${
              matchedAlgo
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-red-700 dark:text-red-400'
            }`}
          >
            {matchedAlgo
              ? `Exact Match Confirmed (${matchedAlgo})`
              : 'No match against the computed digests above.'}
          </p>
        )}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 18. COLOR CODE CONVERTER WORKSPACE
 * -------------------------------------------------------------------------- */
const COLOR_SWATCHES = ['#2563EB', '#06B6D4', '#7C3AED', '#172554', '#071426', '#10B981', '#F59E0B'];

function ColorConverterWorkspace({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState(tool.exampleInput);
  const { copiedKey, copyText } = useCopyState();

  const result = useMemo(() => parseAndConvertColor(input), [input]);

  return (
    <div className="w-full min-w-0 space-y-5">
      <div className="grid gap-4 md:grid-cols-[1fr_auto]">
        <div className="min-w-0 space-y-1.5">
          <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            Enter HEX, RGB, or HSL Color
          </label>
          <div className="flex min-w-0 items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="#2563EB, rgb(37, 99, 235), or hsl(221, 83%, 53%)"
              className="w-full min-w-0 flex-1 rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2.5 font-mono text-sm text-[#172554] focus:border-[#2563EB] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#071426] dark:text-white"
            />
            <input
              type="color"
              aria-label="Visual color picker"
              value={result.valid && result.hex ? result.hex : '#2563EB'}
              onChange={(e) => setInput(e.target.value.toUpperCase())}
              className="h-11 w-14 shrink-0 cursor-pointer rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-[#071426]"
            />
          </div>
        </div>
        <div className="flex items-end gap-2">
          <button
            type="button"
            onClick={() => setInput('#2563EB')}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-200"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Quick Swatches:</span>
        {COLOR_SWATCHES.map((hex) => (
          <button
            key={hex}
            type="button"
            onClick={() => setInput(hex)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-700 hover:border-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-200"
          >
            <span className="h-3 w-3 rounded-sm border border-black/10" style={{ backgroundColor: hex }} />
            {hex}
          </button>
        ))}
      </div>

      {!result.valid ? (
        <ErrorAlert message={result.error ?? 'Invalid color.'} />
      ) : (
        <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
          {/* Preview Swatch */}
          <div
            className="flex min-h-[180px] min-w-0 flex-col justify-between rounded-2xl border border-slate-200 p-4 dark:border-slate-700"
            style={{ backgroundColor: result.hex }}
          >
            <span className="inline-block w-fit rounded-lg bg-white/90 px-2.5 py-1 font-mono text-xs font-bold text-[#172554]">
              {result.hex}
            </span>
            <div className="space-y-1 text-xs font-semibold">
              <div className="text-white">White text: {result.contrastWhite}:1</div>
              <div className="text-[#071426]">Navy text: {result.contrastDark}:1</div>
            </div>
          </div>

          {/* Converted Formats */}
          <div className="min-w-0 space-y-3">
            {[
              { label: 'HEX', value: result.hex, key: 'hex' },
              { label: 'RGB', value: result.rgb, key: 'rgb' },
              { label: 'HSL', value: result.hsl, key: 'hsl' },
            ].map((item) => (
              <div
                key={item.key}
                className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-[#071426]"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {item.label}
                  </div>
                  <code className="block break-all font-mono text-sm font-bold text-[#172554] dark:text-cyan-100">
                    {item.value}
                  </code>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(item.value ?? '', item.key)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:text-slate-300"
                >
                  {copiedKey === item.key ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedKey === item.key ? 'Copied' : 'Copy'}
                </button>
              </div>
            ))}

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-[#071426] dark:text-slate-300">
              <span>
                Detected input: <strong>{result.detectedFormat}</strong>
              </span>
              <span className="tabular-nums">
                WCAG vs White:{' '}
                <strong className={result.contrastWhite && result.contrastWhite >= 4.5 ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}>
                  {result.contrastWhite}:1 ({result.contrastWhite && result.contrastWhite >= 4.5 ? 'AA Pass' : 'Large/UI only'})
                </strong>
              </span>
              <span className="tabular-nums">
                WCAG vs Dark Navy:{' '}
                <strong className={result.contrastDark && result.contrastDark >= 4.5 ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}>
                  {result.contrastDark}:1 ({result.contrastDark && result.contrastDark >= 4.5 ? 'AA Pass' : 'Large/UI only'})
                </strong>
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
 * ROUTER SWITCH FOR ALL 18 TOOLS
 * -------------------------------------------------------------------------- */
export function ToolWorkspace({ tool }: { tool: ToolDefinition }) {
  switch (tool.slug) {
    case 'json-formatter':
      return <JsonFormatterWorkspace tool={tool} />;
    case 'json-validator':
      return <JsonValidatorWorkspace tool={tool} />;
    case 'html-formatter':
      return <CodeFormatterWorkspace tool={tool} language="html" />;
    case 'css-formatter':
      return <CodeFormatterWorkspace tool={tool} language="css" />;
    case 'javascript-formatter':
      return <CodeFormatterWorkspace tool={tool} language="javascript" />;
    case 'code-minifier':
      return <CodeMinifierWorkspace tool={tool} />;
    case 'html-minifier':
      return <CodeMinifierWorkspace tool={tool} fixedLanguage="html" />;
    case 'css-minifier':
      return <CodeMinifierWorkspace tool={tool} fixedLanguage="css" />;
    case 'javascript-minifier':
      return <CodeMinifierWorkspace tool={tool} fixedLanguage="javascript" />;
    case 'base64-encoder':
      return <Base64Workspace tool={tool} mode="encode" />;
    case 'base64-decoder':
      return <Base64Workspace tool={tool} mode="decode" />;
    case 'url-encoder':
      return <UrlWorkspace tool={tool} mode="encode" />;
    case 'url-decoder':
      return <UrlWorkspace tool={tool} mode="decode" />;
    case 'uuid-generator':
      return <UuidGeneratorWorkspace />;
    case 'regex-tester':
      return <RegexTesterWorkspace />;
    case 'timestamp-converter':
      return <TimestampConverterWorkspace />;
    case 'hash-generator':
      return <HashGeneratorWorkspace tool={tool} />;
    case 'color-code-converter':
      return <ColorConverterWorkspace tool={tool} />;
    default:
      return (
        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          <Sparkles className="h-4 w-4 text-[#2563EB]" />
          Tool workspace ready.
        </div>
      );
  }
}
