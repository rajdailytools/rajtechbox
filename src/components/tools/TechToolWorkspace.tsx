import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  Plus,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import type { UnifiedTool } from '../../data/catalog';
import { COUNTRIES } from '../../data/countries';
import { TECH_TOOL_SPEC_MAP, type TechToolSpec } from '../../data/techToolSchemas';
import { useCountryPreference } from '../../hooks/useCountryPreference';
import {
  analyzeTextStats,
  calculateScreenMetrics,
  calculateSubnet,
  convertTextCase,
  generateSecurePassword,
  inspectIpAddressOffline,
} from '../../utils/techCalculations';

function useCopy() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copy = useCallback(async (text: string, key = 'main') => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
  }, []);
  return { copiedKey, copy };
}

function InputField({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold text-[#24183B] dark:text-[#F1E9FF]">
        {label}
      </label>
      {children}
    </div>
  );
}

const INPUT_CLASS =
  'w-full rounded-xl border border-[#7652C8]/25 bg-[#FAF7FF] px-3.5 py-2.5 text-sm font-medium text-[#24183B] transition placeholder:text-[#24183B]/40 focus:border-[#7652C8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B99AF7]/35 dark:border-[#B99AF7]/25 dark:bg-[#160E26] dark:text-white dark:focus:border-[#B99AF7]';

function ValidationError({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
      <span className="min-w-0">{message}</span>
    </div>
  );
}

function ActionRow({
  onReset,
  onClear,
  copyText,
  copyLabel = 'Copy Result',
}: {
  onReset?: () => void;
  onClear?: () => void;
  copyText?: string;
  copyLabel?: string;
}) {
  const { copiedKey, copy } = useCopy();
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {copyText && (
        <button
          type="button"
          onClick={() => copy(copyText, 'main')}
          className="rtb-bronze-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition"
        >
          {copiedKey === 'main' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copiedKey === 'main' ? 'Copied' : copyLabel}
        </button>
      )}
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#7652C8]/25 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#24183B] transition hover:border-[#7652C8] hover:bg-[#F1E9FF] dark:border-[#B99AF7]/25 dark:bg-[#1E1334] dark:text-[#F1E9FF]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Example
        </button>
      )}
      {onClear && (
        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-red-300 hover:text-red-700 dark:border-slate-700 dark:bg-[#1E1334] dark:text-slate-300"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Clear
        </button>
      )}
    </div>
  );
}

/* =========================================================================
 * SCHEMA-DRIVEN CALCULATOR / CONVERTER / ESTIMATOR
 * ========================================================================= */
function SchemaTechWorkspace({ spec }: { spec: TechToolSpec }) {
  const { savedCountry, setSavedCountry } = useCountryPreference();
  const ctx = useMemo(
    () => ({
      currencySymbol: savedCountry?.currencySymbol ?? '$',
      currencyCode: savedCountry?.currencyCode ?? 'USD',
      tempUnit: savedCountry?.temperatureUnit ?? ('C' as const),
    }),
    [savedCountry],
  );

  const buildDefaults = useCallback(() => {
    const map: Record<string, string> = {};
    (spec.fields ?? []).forEach((f) => {
      if (spec.slug === 'celsius-to-fahrenheit-converter' && f.key === 'fromUnit') {
        map[f.key] = ctx.tempUnit;
      } else {
        map[f.key] = String(f.defaultValue);
      }
    });
    return map;
  }, [spec, ctx.tempUnit]);

  const [values, setValues] = useState<Record<string, string>>(buildDefaults);

  useEffect(() => {
    setValues(buildDefaults());
  }, [spec.slug, buildDefaults]);

  const result = useMemo(() => {
    if (!spec.compute) return null;
    return spec.compute(values, ctx);
  }, [spec, values, ctx]);

  const clearAll = () => {
    const empty: Record<string, string> = {};
    (spec.fields ?? []).forEach((f) => {
      empty[f.key] = f.type === 'select' ? String(f.defaultValue) : '';
    });
    setValues(empty);
  };

  return (
    <div className="space-y-6">
      {/* Inputs Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(spec.fields ?? []).map((f) => {
          const id = `field-${spec.slug}-${f.key}`;
          return (
            <InputField key={f.key} label={`${f.label}${f.unit ? ` (${f.unit})` : ''}`} id={id}>
              {f.type === 'select' ? (
                <select
                  id={id}
                  value={values[f.key] ?? ''}
                  onChange={(e) => setValues((prev) => ({ ...prev, [f.key]: e.target.value }))}
                  className={INPUT_CLASS}
                >
                  {(f.options ?? []).map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={id}
                  type="number"
                  inputMode="decimal"
                  value={values[f.key] ?? ''}
                  min={f.min}
                  max={f.max}
                  step={f.step ?? 'any'}
                  onChange={(e) => setValues((prev) => ({ ...prev, [f.key]: e.target.value }))}
                  placeholder={`Enter ${f.label.toLowerCase()}`}
                  className={`${INPUT_CLASS} tabular-nums`}
                />
              )}
            </InputField>
          );
        })}
      </div>

      {/* Actions */}
      <ActionRow
        copyText={result && !result.error ? result.copySummary : undefined}
        onReset={() => setValues(buildDefaults())}
        onClear={clearAll}
      />

      {/* Result Display */}
      {result?.error ? (
        <ValidationError message={result.error} />
      ) : result ? (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#7652C8]/20 bg-gradient-to-br from-[#F1E9FF] via-white to-[#FFF3DF] p-5 sm:p-6 dark:border-[#B99AF7]/25 dark:from-[#2C1B4B] dark:via-[#22163A] dark:to-[#3A2218]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#7652C8] dark:text-[#B99AF7]">
              {result.primaryLabel}
            </p>
            <p className="mt-1 break-words text-3xl font-extrabold tabular-nums tracking-tight text-[#24183B] sm:text-4xl dark:text-white">
              {result.primaryValue}
            </p>
            {result.primarySub && (
              <p className="mt-1.5 text-sm font-medium text-[#713A24] dark:text-[#F5D6A6]">
                {result.primarySub}
              </p>
            )}
          </div>

          {result.rows.length > 0 && (
            <div className="overflow-hidden rounded-2xl border border-[#7652C8]/15 bg-white dark:border-[#B99AF7]/20 dark:bg-[#1E1334]">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-[#7652C8]/10 dark:divide-[#B99AF7]/15">
                  {result.rows.map((row) => (
                    <tr
                      key={row.label}
                      className={row.highlight ? 'bg-[#F1E9FF]/55 dark:bg-[#2F1E4F]/60' : ''}
                    >
                      <td className="px-4 py-3 font-semibold text-[#24183B]/80 dark:text-[#F1E9FF]/80">
                        {row.label}
                      </td>
                      <td className="px-4 py-3 text-right font-mono font-bold tabular-nums text-[#713A24] dark:text-[#F5D6A6]">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {result.formulaUsed && (
            <div className="rounded-xl border border-[#C88962]/25 bg-[#FFF8EE] px-4 py-3 text-xs text-[#713A24] dark:border-[#C88962]/30 dark:bg-[#2A1B16] dark:text-[#F5D6A6]">
              <strong>Formula:</strong> <span className="font-mono">{result.formulaUsed}</span>
            </div>
          )}
        </div>
      ) : null}

      {(spec.slug.includes('electricity') || spec.slug.includes('power-consumption')) && (
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#24183B]/70 dark:text-[#F1E9FF]/70">
          <label htmlFor={`${spec.slug}-currency-pref`} className="font-semibold">
            Currency / Region:
          </label>
          <select
            id={`${spec.slug}-currency-pref`}
            value={savedCountry?.slug ?? ''}
            onChange={(e) => setSavedCountry(e.target.value || null)}
            className="rounded-lg border border-[#B99AF7]/40 bg-white px-2.5 py-1 text-xs font-semibold text-[#24183B] outline-none focus:border-[#7652C8] dark:border-[#B99AF7]/30 dark:bg-[#1E1432] dark:text-[#F1E9FF]"
          >
            <option value="">Default (USD $)</option>
            {COUNTRIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name} ({c.currencyCode} {c.currencySymbol})
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * CUSTOM: QR CODE GENERATOR (using `qrcode`)
 * ========================================================================= */
function QrCodeWorkspace() {
  const [text, setText] = useState('https://rajtechbox.online');
  const [size, setSize] = useState(260);
  const [ecLevel, setEcLevel] = useState<'L' | 'M' | 'Q' | 'H'>('M');
  const [fg, setFg] = useState('#24183B');
  const [bg, setBg] = useState('#FFFFFF');
  const [svgMarkup, setSvgMarkup] = useState('');
  const [error, setError] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const trimmed = text.trim();
    if (!trimmed) {
      setError('Enter a URL, text message, phone number, or email to generate a QR code.');
      setSvgMarkup('');
      return;
    }
    setError('');
    if (canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        trimmed,
        { width: size, margin: 2, errorCorrectionLevel: ecLevel, color: { dark: fg, light: bg } },
        (err) => {
          if (err) setError(`Unable to generate QR code: ${err.message}`);
        },
      );
    }
    QRCode.toString(
      trimmed,
      { type: 'svg', width: size, margin: 2, errorCorrectionLevel: ecLevel, color: { dark: fg, light: bg } },
      (err, str) => {
        if (!err && str) setSvgMarkup(str);
      },
    );
  }, [text, size, ecLevel, fg, bg]);

  const downloadPng = () => {
    if (!canvasRef.current || error) return;
    const link = document.createElement('a');
    link.download = 'rajtechbox-qrcode.png';
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
  };

  const downloadSvg = () => {
    if (!svgMarkup || error) return;
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = 'rajtechbox-qrcode.svg';
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="min-w-0 space-y-4 lg:col-span-7">
        <InputField label="Text, URL, Email, or Phone" id="qr-text">
          <textarea
            id="qr-text"
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="https://rajtechbox.online"
            className={INPUT_CLASS}
          />
        </InputField>

        <div className="grid gap-4 sm:grid-cols-2">
          <InputField label={`Size (${size} × ${size} px)`} id="qr-size">
            <input
              id="qr-size"
              type="range"
              min={160}
              max={512}
              step={20}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="mt-2 w-full accent-[#7652C8]"
            />
          </InputField>
          <InputField label="Error Correction" id="qr-ec">
            <select
              id="qr-ec"
              value={ecLevel}
              onChange={(e) => setEcLevel(e.target.value as 'L' | 'M' | 'Q' | 'H')}
              className={INPUT_CLASS}
            >
              <option value="L">L — Low (7% recovery)</option>
              <option value="M">M — Medium (15% recovery)</option>
              <option value="Q">Q — Quartile (25% recovery)</option>
              <option value="H">H — High (30% recovery)</option>
            </select>
          </InputField>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <InputField label="Foreground Color" id="qr-fg">
            <div className="flex items-center gap-2">
              <input id="qr-fg" type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-10 w-12 cursor-pointer rounded-lg border border-slate-200 p-0.5" />
              <span className="font-mono text-xs font-semibold uppercase">{fg}</span>
            </div>
          </InputField>
          <InputField label="Background Color" id="qr-bg">
            <div className="flex items-center gap-2">
              <input id="qr-bg" type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-10 w-12 cursor-pointer rounded-lg border border-slate-200 p-0.5" />
              <span className="font-mono text-xs font-semibold uppercase">{bg}</span>
            </div>
          </InputField>
        </div>

        <div className="flex flex-wrap gap-2.5 pt-2">
          <button
            type="button"
            onClick={downloadPng}
            disabled={Boolean(error)}
            className="rtb-bronze-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            Download PNG
          </button>
          <button
            type="button"
            onClick={downloadSvg}
            disabled={Boolean(error)}
            className="rtb-lavender-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            Download SVG
          </button>
          <button
            type="button"
            onClick={() => {
              setText('https://rajtechbox.online');
              setFg('#24183B');
              setBg('#FFFFFF');
              setSize(260);
              setEcLevel('M');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#7652C8]/25 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#24183B] dark:border-[#B99AF7]/25 dark:bg-[#1E1334] dark:text-[#F1E9FF]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
        {error && <ValidationError message={error} />}
      </div>

      <div className="flex flex-col items-center justify-center rounded-2xl border border-[#7652C8]/15 bg-[#FAF7FF] p-6 lg:col-span-5 dark:border-[#B99AF7]/20 dark:bg-[#160E26]">
        <div className="max-w-full overflow-hidden rounded-2xl bg-white p-4 shadow-md ring-1 ring-[#7652C8]/10">
          <canvas ref={canvasRef} className="block h-auto max-w-full" />
        </div>
        <p className="mt-3 text-center text-xs font-medium text-[#24183B]/70 dark:text-[#F1E9FF]/70">
          Generated locally in your browser · Never expires
        </p>
      </div>
    </div>
  );
}

/* =========================================================================
 * CUSTOM: PASSWORD GENERATOR
 * ========================================================================= */
function PasswordWorkspace() {
  const [opts, setOpts] = useState({
    length: 18,
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    excludeAmbiguous: false,
  });
  const [seed, setSeed] = useState(0);
  const { copiedKey, copy } = useCopy();

  const generated = useMemo(() => {
    void seed;
    try {
      return generateSecurePassword(opts);
    } catch (e) {
      return {
        password: '',
        entropyBits: 0,
        strengthLabel: 'Error',
        strengthPercent: 0,
        error: e instanceof Error ? e.message : 'Unable to generate password.',
      };
    }
  }, [opts, seed]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#7652C8]/25 bg-gradient-to-br from-[#F1E9FF] to-[#FFF3DF] p-5 dark:border-[#B99AF7]/25 dark:from-[#2C1B4B] dark:to-[#3A2218]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 flex-1 break-all font-mono text-xl font-bold tracking-wide text-[#24183B] sm:text-2xl dark:text-white">
            {generated.password || '—'}
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => setSeed((s) => s + 1)}
              className="rtb-lavender-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white"
            >
              <RefreshCw className="h-4 w-4" />
              New
            </button>
            <button
              type="button"
              onClick={() => copy(generated.password, 'pw')}
              disabled={!generated.password}
              className="rtb-bronze-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white disabled:opacity-50"
            >
              {copiedKey === 'pw' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copiedKey === 'pw' ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs font-bold text-[#713A24] dark:text-[#F5D6A6]">
            <span>Strength: {generated.strengthLabel}</span>
            <span className="tabular-nums">{generated.entropyBits.toFixed(1)} bits entropy</span>
          </div>
          <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/80 dark:bg-black/30">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${generated.strengthPercent}%`,
                background: 'linear-gradient(90deg, #A65A2E 0%, #7652C8 100%)',
              }}
            />
          </div>
        </div>
      </div>

      {generated.error && <ValidationError message={generated.error} />}

      <InputField label={`Password Length: ${opts.length} characters`} id="pw-len">
        <input
          id="pw-len"
          type="range"
          min={6}
          max={64}
          value={opts.length}
          onChange={(e) => setOpts((p) => ({ ...p, length: Number(e.target.value) }))}
          className="w-full accent-[#7652C8]"
        />
      </InputField>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { key: 'uppercase', label: 'Uppercase (A–Z)' },
          { key: 'lowercase', label: 'Lowercase (a–z)' },
          { key: 'numbers', label: 'Numbers (0–9)' },
          { key: 'symbols', label: 'Symbols (!@#$%...)' },
          { key: 'excludeAmbiguous', label: 'Exclude Ambiguous (0,O,l,1,I)' },
        ].map((item) => (
          <label
            key={item.key}
            className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#7652C8]/15 bg-[#FAF7FF] px-4 py-3 text-sm font-medium text-[#24183B] dark:border-[#B99AF7]/20 dark:bg-[#160E26] dark:text-[#F1E9FF]"
          >
            <input
              type="checkbox"
              checked={opts[item.key as keyof typeof opts] as boolean}
              onChange={(e) => setOpts((p) => ({ ...p, [item.key]: e.target.checked }))}
              className="h-4 w-4 rounded accent-[#7652C8]"
            />
            <span>{item.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
 * CUSTOM: TEXT CASE CONVERTER
 * ========================================================================= */
function TextCaseWorkspace() {
  const [text, setText] = useState('smart tech tools platform for everyday digital needs');
  const [mode, setMode] = useState('title');
  const output = useMemo(() => convertTextCase(text, mode), [text, mode]);

  const modes = [
    { id: 'upper', label: 'UPPERCASE' },
    { id: 'lower', label: 'lowercase' },
    { id: 'title', label: 'Title Case' },
    { id: 'sentence', label: 'Sentence case' },
    { id: 'camel', label: 'camelCase' },
    { id: 'pascal', label: 'PascalCase' },
    { id: 'snake', label: 'snake_case' },
    { id: 'kebab', label: 'kebab-case' },
    { id: 'constant', label: 'CONSTANT_CASE' },
    { id: 'alternating', label: 'aLtErNaTiNg' },
  ];

  return (
    <div className="space-y-5">
      <InputField label="Input Text" id="tc-input">
        <textarea
          id="tc-input"
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste text to convert..."
          className={INPUT_CLASS}
        />
      </InputField>

      <div className="flex flex-wrap gap-2">
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              mode === m.id
                ? 'rtb-lavender-btn text-white'
                : 'border border-[#7652C8]/20 bg-white text-[#24183B] hover:bg-[#F1E9FF] dark:border-[#B99AF7]/25 dark:bg-[#1E1334] dark:text-[#F1E9FF]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <InputField label="Converted Output" id="tc-output">
        <textarea id="tc-output" rows={4} readOnly value={output} className={`${INPUT_CLASS} font-mono`} />
      </InputField>

      <ActionRow
        copyText={output}
        copyLabel="Copy Output"
        onReset={() => setText('smart tech tools platform for everyday digital needs')}
        onClear={() => setText('')}
      />
    </div>
  );
}

/* =========================================================================
 * CUSTOM: WORD & CHARACTER COUNTER
 * ========================================================================= */
function WordCounterWorkspace() {
  const [text, setText] = useState(
    'RajTechBox offers fast, browser-based calculators, converters, and phone or laptop utilities with zero data uploads.',
  );
  const stats = useMemo(() => analyzeTextStats(text), [text]);

  const cards = [
    { label: 'Words', value: stats.words },
    { label: 'Characters', value: stats.chars },
    { label: 'No Spaces', value: stats.charsNoSpaces },
    { label: 'Sentences', value: stats.sentences },
    { label: 'Paragraphs', value: stats.paragraphs },
    { label: 'Lines', value: stats.lines },
    { label: 'UTF-8 Bytes', value: stats.bytes },
    { label: 'Reading Time', value: stats.words ? `${Math.max(1, Math.ceil(stats.readingMinutes))} min` : '0 min' },
  ];

  return (
    <div className="space-y-5">
      <InputField label="Type or Paste Your Text" id="wc-input">
        <textarea
          id="wc-input"
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste text here..."
          className={INPUT_CLASS}
        />
      </InputField>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className="rounded-2xl border border-[#7652C8]/15 bg-gradient-to-br from-[#F1E9FF]/70 to-white p-4 text-center dark:border-[#B99AF7]/20 dark:from-[#2C1B4B] dark:to-[#1E1334]"
          >
            <div className="text-2xl font-extrabold tabular-nums text-[#7652C8] dark:text-[#F5D6A6]">
              {c.value}
            </div>
            <div className="mt-1 text-xs font-semibold text-[#24183B]/75 dark:text-[#F1E9FF]/75">
              {c.label}
            </div>
          </div>
        ))}
      </div>

      <ActionRow
        copyText={`Words: ${stats.words} | Characters: ${stats.chars} (no spaces: ${stats.charsNoSpaces}) | Sentences: ${stats.sentences} | Paragraphs: ${stats.paragraphs}`}
        copyLabel="Copy Summary"
        onClear={() => setText('')}
      />
    </div>
  );
}

/* =========================================================================
 * CUSTOM: SUBNET CALCULATOR
 * ========================================================================= */
function SubnetWorkspace() {
  const [ip, setIp] = useState('192.168.1.10');
  const [cidr, setCidr] = useState('24');
  const res = useMemo(() => calculateSubnet(ip, Number(cidr)), [ip, cidr]);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <InputField label="IPv4 Address" id="sub-ip">
          <input id="sub-ip" value={ip} onChange={(e) => setIp(e.target.value)} placeholder="192.168.1.10" className={`${INPUT_CLASS} font-mono`} />
        </InputField>
        <InputField label={`CIDR Prefix (/${cidr})`} id="sub-cidr">
          <select id="sub-cidr" value={cidr} onChange={(e) => setCidr(e.target.value)} className={`${INPUT_CLASS} font-mono`}>
            {Array.from({ length: 33 }, (_, i) => (
              <option key={i} value={String(i)}>
                /{i} ({(2 ** (32 - i)).toLocaleString('en-US')} addrs)
              </option>
            ))}
          </select>
        </InputField>
      </div>

      <ActionRow
        copyText={res.valid ? `Network: ${res.networkAddress}/${res.cidr} | Mask: ${res.subnetMask} | Broadcast: ${res.broadcastAddress} | Range: ${res.firstUsable} – ${res.lastUsable} (${res.usableHosts} usable)` : undefined}
        onReset={() => { setIp('192.168.1.10'); setCidr('24'); }}
      />

      {!res.valid ? (
        <ValidationError message={res.error || 'Invalid IPv4 subnet.'} />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#7652C8]/15 bg-white dark:border-[#B99AF7]/20 dark:bg-[#1E1334]">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-[#7652C8]/10 dark:divide-[#B99AF7]/15">
              {[
                ['Network Address', `${res.networkAddress}/${res.cidr}`],
                ['Subnet Mask', res.subnetMask],
                ['Wildcard Mask', res.wildcardMask],
                ['Broadcast Address', res.broadcastAddress],
                ['First Usable Host', res.firstUsable],
                ['Last Usable Host', res.lastUsable],
                ['Total Addresses', res.totalAddresses?.toLocaleString('en-US')],
                ['Usable Host Count', res.usableHosts?.toLocaleString('en-US')],
                ['IPv4 Class', res.ipClass],
                ['Binary Mask', res.binaryMask],
              ].map(([k, v]) => (
                <tr key={String(k)}>
                  <td className="px-4 py-3 font-semibold text-[#24183B]/80 dark:text-[#F1E9FF]/80">{k}</td>
                  <td className="break-all px-4 py-3 text-right font-mono font-bold text-[#713A24] dark:text-[#F5D6A6]">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * CUSTOM: IP ADDRESS INFO (OFFLINE RFC PARSER)
 * ========================================================================= */
function IpInfoWorkspace() {
  const [ip, setIp] = useState('192.168.1.10');
  const res = useMemo(() => inspectIpAddressOffline(ip), [ip]);

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-2.5 rounded-xl border border-[#7652C8]/20 bg-[#F1E9FF]/60 px-4 py-3 text-xs text-[#24183B] dark:border-[#B99AF7]/25 dark:bg-[#2A1B47] dark:text-[#F1E9FF]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#7652C8] dark:text-[#B99AF7]" />
        <span>
          <strong>Offline Inspector:</strong> Validates IPv4/IPv6 syntax, RFC scope (Private, Public, Loopback, Link-Local, CG-NAT), class, hex, integer, and binary locally. Live city/ISP GeoIP requires an external API and is intentionally not fabricated.
        </span>
      </div>

      <InputField label="Enter IPv4 or IPv6 Address" id="ip-info-in">
        <input id="ip-info-in" value={ip} onChange={(e) => setIp(e.target.value)} placeholder="e.g. 192.168.1.10 or 2001:db8::1" className={`${INPUT_CLASS} font-mono`} />
      </InputField>

      <div className="flex flex-wrap gap-2">
        {['192.168.1.10', '10.0.0.1', '127.0.0.1', '8.8.8.8', '2001:db8::1', 'fe80::1'].map((ex) => (
          <button key={ex} type="button" onClick={() => setIp(ex)} className="rounded-lg border border-[#7652C8]/20 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-[#7652C8] hover:bg-[#F1E9FF] dark:border-[#B99AF7]/25 dark:bg-[#1E1334] dark:text-[#B99AF7]">
            {ex}
          </button>
        ))}
      </div>

      {!res.valid ? (
        <ValidationError message={res.error || 'Invalid IP address.'} />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#7652C8]/15 bg-white dark:border-[#B99AF7]/20 dark:bg-[#1E1334]">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-[#7652C8]/10 dark:divide-[#B99AF7]/15">
              {[
                ['Version', res.version],
                ['Normalized Address', res.normalized],
                ['Scope / Type', res.scope],
                ['Details', res.rfcNote],
                ...(res.ipClass ? [['IPv4 Class', res.ipClass]] : []),
                ...(res.integer ? [['Decimal Integer', res.integer]] : []),
                ...(res.hex ? [['Hexadecimal', res.hex]] : []),
                ...(res.binary ? [['Binary', res.binary]] : []),
              ].map(([k, v]) => (
                <tr key={String(k)}>
                  <td className="px-4 py-3 font-semibold text-[#24183B]/80 dark:text-[#F1E9FF]/80">{k}</td>
                  <td className="break-all px-4 py-3 text-right font-mono text-xs font-bold text-[#713A24] sm:text-sm dark:text-[#F5D6A6]">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * CUSTOM: BINARY / DECIMAL / HEX / OCTAL CONVERTER (BigInt)
 * ========================================================================= */
function RadixWorkspace() {
  const [base, setBase] = useState<'2' | '10' | '16' | '8'>('2');
  const [raw, setRaw] = useState('10110110');

  const parsed = useMemo(() => {
    const clean = raw.trim().replace(/^0[bxo]/i, '').replace(/\s+/g, '');
    if (!clean) return { error: 'Enter a number to convert.' };
    try {
      const patterns: Record<string, RegExp> = {
        '2': /^[01]+$/,
        '8': /^[0-7]+$/,
        '10': /^\d+$/,
        '16': /^[0-9a-fA-F]+$/,
      };
      if (!patterns[base].test(clean)) {
        return { error: `Input contains invalid digits for base-${base}.` };
      }
      const prefix = base === '2' ? '0b' : base === '8' ? '0o' : base === '16' ? '0x' : '';
      const n = BigInt(prefix + clean);
      return {
        bin: n.toString(2),
        dec: n.toString(10),
        oct: n.toString(8),
        hex: n.toString(16).toUpperCase(),
      };
    } catch {
      return { error: 'Unable to parse value. Enter a non-negative integer.' };
    }
  }, [raw, base]);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <InputField label="Input Base" id="rad-base">
          <select id="rad-base" value={base} onChange={(e) => setBase(e.target.value as '2' | '10' | '16' | '8')} className={INPUT_CLASS}>
            <option value="2">Binary (Base 2)</option>
            <option value="10">Decimal (Base 10)</option>
            <option value="16">Hexadecimal (Base 16)</option>
            <option value="8">Octal (Base 8)</option>
          </select>
        </InputField>
        <div className="sm:col-span-2">
          <InputField label="Number Input" id="rad-in">
            <input id="rad-in" value={raw} onChange={(e) => setRaw(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
          </InputField>
        </div>
      </div>

      {'error' in parsed ? (
        <ValidationError message={parsed.error ?? 'Invalid number'} />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ['Binary (Base 2)', parsed.bin],
            ['Decimal (Base 10)', parsed.dec],
            ['Hexadecimal (Base 16)', `0x${parsed.hex}`],
            ['Octal (Base 8)', parsed.oct],
          ].map(([k, v]) => (
            <div key={k} className="rounded-2xl border border-[#7652C8]/15 bg-[#FAF7FF] p-4 dark:border-[#B99AF7]/20 dark:bg-[#160E26]">
              <div className="text-xs font-bold text-[#7652C8] dark:text-[#B99AF7]">{k}</div>
              <div className="mt-1 break-all font-mono text-lg font-extrabold text-[#24183B] dark:text-white">{v}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * CUSTOM: PERCENTAGE CALCULATOR (3 MODES)
 * ========================================================================= */
function PercentageWorkspace() {
  const [a1, setA1] = useState('15');
  const [b1, setB1] = useState('2400');
  const [a2, setA2] = useState('45');
  const [b2, setB2] = useState('200');
  const [oldV, setOldV] = useState('100');
  const [newV, setNewV] = useState('135');

  const r1 = (Number(a1) / 100) * Number(b1);
  const r2 = Number(b2) !== 0 ? (Number(a2) / Number(b2)) * 100 : NaN;
  const r3 = Number(oldV) !== 0 ? ((Number(newV) - Number(oldV)) / Number(oldV)) * 100 : NaN;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 rounded-2xl border border-[#7652C8]/15 bg-[#FAF7FF] p-4 sm:grid-cols-3 sm:items-end dark:border-[#B99AF7]/20 dark:bg-[#160E26]">
        <InputField label="What is X %" id="pct-a1">
          <input id="pct-a1" type="number" value={a1} onChange={(e) => setA1(e.target.value)} className={INPUT_CLASS} />
        </InputField>
        <InputField label="of Y" id="pct-b1">
          <input id="pct-b1" type="number" value={b1} onChange={(e) => setB1(e.target.value)} className={INPUT_CLASS} />
        </InputField>
        <div className="rounded-xl bg-gradient-to-r from-[#7652C8] to-[#A65A2E] px-4 py-2.5 text-center font-mono text-lg font-extrabold text-white tabular-nums">
          {Number.isFinite(r1) ? r1.toFixed(2) : '—'}
        </div>
      </div>

      <div className="grid gap-4 rounded-2xl border border-[#7652C8]/15 bg-[#FAF7FF] p-4 sm:grid-cols-3 sm:items-end dark:border-[#B99AF7]/20 dark:bg-[#160E26]">
        <InputField label="X is what % of" id="pct-a2">
          <input id="pct-a2" type="number" value={a2} onChange={(e) => setA2(e.target.value)} className={INPUT_CLASS} />
        </InputField>
        <InputField label="Y" id="pct-b2">
          <input id="pct-b2" type="number" value={b2} onChange={(e) => setB2(e.target.value)} className={INPUT_CLASS} />
        </InputField>
        <div className="rounded-xl bg-gradient-to-r from-[#7652C8] to-[#A65A2E] px-4 py-2.5 text-center font-mono text-lg font-extrabold text-white tabular-nums">
          {Number.isFinite(r2) ? `${r2.toFixed(2)}%` : 'Div/0'}
        </div>
      </div>

      <div className="grid gap-4 rounded-2xl border border-[#7652C8]/15 bg-[#FAF7FF] p-4 sm:grid-cols-3 sm:items-end dark:border-[#B99AF7]/20 dark:bg-[#160E26]">
        <InputField label="From (Old Value)" id="pct-old">
          <input id="pct-old" type="number" value={oldV} onChange={(e) => setOldV(e.target.value)} className={INPUT_CLASS} />
        </InputField>
        <InputField label="To (New Value)" id="pct-new">
          <input id="pct-new" type="number" value={newV} onChange={(e) => setNewV(e.target.value)} className={INPUT_CLASS} />
        </InputField>
        <div className="rounded-xl bg-gradient-to-r from-[#7652C8] to-[#A65A2E] px-4 py-2.5 text-center font-mono text-lg font-extrabold text-white tabular-nums">
          {Number.isFinite(r3) ? `${r3 >= 0 ? '+' : ''}${r3.toFixed(2)}%` : 'Div/0'}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
 * CUSTOM: SCREEN RESOLUTION CHECKER (PHONE & LAPTOP)
 * ========================================================================= */
function ScreenResolutionWorkspace({ isLaptop }: { isLaptop: boolean }) {
  const [live, setLive] = useState(() => ({
    vw: typeof window !== 'undefined' ? window.innerWidth : 0,
    vh: typeof window !== 'undefined' ? window.innerHeight : 0,
    sw: typeof window !== 'undefined' ? window.screen?.width ?? 0 : 0,
    sh: typeof window !== 'undefined' ? window.screen?.height ?? 0 : 0,
    dpr: typeof window !== 'undefined' ? window.devicePixelRatio ?? 1 : 1,
    depth: typeof window !== 'undefined' ? window.screen?.colorDepth ?? 24 : 24,
  }));

  useEffect(() => {
    const update = () =>
      setLive({
        vw: window.innerWidth,
        vh: window.innerHeight,
        sw: window.screen?.width ?? 0,
        sh: window.screen?.height ?? 0,
        dpr: window.devicePixelRatio ?? 1,
        depth: window.screen?.colorDepth ?? 24,
      });
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const [manW, setManW] = useState(isLaptop ? '1920' : '1080');
  const [manH, setManH] = useState(isLaptop ? '1080' : '2400');
  const m = useMemo(() => {
    const w = Number(manW);
    const h = Number(manH);
    if (!Number.isFinite(w) || w <= 0 || !Number.isFinite(h) || h <= 0) return null;
    return calculateScreenMetrics(w, h, 1);
  }, [manW, manH]);

  const physW = Math.round(live.sw * live.dpr);
  const physH = Math.round(live.sh * live.dpr);

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Viewport Size (CSS)', value: `${live.vw} × ${live.vh}` },
          { label: 'Screen Size (CSS)', value: `${live.sw} × ${live.sh}` },
          { label: 'Estimated Physical px', value: `${physW} × ${physH}` },
          { label: 'DPR / Color Depth', value: `${live.dpr.toFixed(2)}× · ${live.depth}-bit` },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-[#7652C8]/15 bg-gradient-to-br from-[#F1E9FF] to-white p-4 dark:border-[#B99AF7]/20 dark:from-[#2C1B4B] dark:to-[#1E1334]">
            <div className="text-xs font-bold text-[#7652C8] dark:text-[#B99AF7]">{item.label}</div>
            <div className="mt-1 font-mono text-lg font-extrabold tabular-nums text-[#24183B] dark:text-white">{item.value}</div>
          </div>
        ))}
      </div>

      <div className="border-t border-[#7652C8]/15 pt-5 dark:border-[#B99AF7]/20">
        <h3 className="mb-3 text-sm font-extrabold text-[#24183B] dark:text-white">Manual Resolution Inspector</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <InputField label="Width (px)" id="res-w">
            <input id="res-w" type="number" value={manW} onChange={(e) => setManW(e.target.value)} className={INPUT_CLASS} />
          </InputField>
          <InputField label="Height (px)" id="res-h">
            <input id="res-h" type="number" value={manH} onChange={(e) => setManH(e.target.value)} className={INPUT_CLASS} />
          </InputField>
        </div>
        {m && (
          <div className="mt-4 flex flex-wrap gap-6 rounded-xl bg-[#FFF8EE] px-4 py-3 text-xs font-semibold text-[#713A24] dark:bg-[#2A1B16] dark:text-[#F5D6A6]">
            <span>Aspect Ratio: <strong>{m.ratioW}:{m.ratioH}</strong></span>
            <span>Total Pixels: <strong>{Math.round(m.totalPixels).toLocaleString('en-US')} px ({m.megapixels.toFixed(2)} MP)</strong></span>
            <span>Orientation: <strong>{Number(manW) > Number(manH) ? 'Landscape' : Number(manW) < Number(manH) ? 'Portrait' : 'Square'}</strong></span>
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
 * CUSTOM: MULTI-APPLIANCE POWER USAGE CALCULATOR
 * ========================================================================= */
interface ApplianceRow {
  id: number;
  name: string;
  watts: string;
  qty: string;
  hours: string;
}

function PowerUsageWorkspace() {
  const { savedCountry } = useCountryPreference();
  const sym = savedCountry?.currencySymbol ?? '$';
  const [rate, setRate] = useState('8');
  const [rows, setRows] = useState<ApplianceRow[]>([
    { id: 1, name: 'Laptop', watts: '45', qty: '1', hours: '8' },
    { id: 2, name: 'Monitor (24")', watts: '30', qty: '1', hours: '8' },
    { id: 3, name: 'Wi-Fi Router', watts: '12', qty: '1', hours: '24' },
  ]);

  const updateRow = (id: number, key: keyof ApplianceRow, val: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [key]: val } : r)));
  };

  const totalDailyKwh = rows.reduce((acc, r) => {
    const w = Number(r.watts) || 0;
    const q = Number(r.qty) || 0;
    const h = Number(r.hours) || 0;
    return acc + (Math.max(0, w) * Math.max(0, q) * Math.max(0, h)) / 1000;
  }, 0);
  const monthlyKwh = totalDailyKwh * 30;
  const rVal = Math.max(0, Number(rate) || 0);

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.id} className="grid gap-3 rounded-xl border border-[#7652C8]/15 bg-[#FAF7FF] p-3 sm:grid-cols-12 sm:items-end dark:border-[#B99AF7]/20 dark:bg-[#160E26]">
            <div className="sm:col-span-4">
              <InputField label="Device" id={`dev-${r.id}`}>
                <input id={`dev-${r.id}`} value={r.name} onChange={(e) => updateRow(r.id, 'name', e.target.value)} className={INPUT_CLASS} />
              </InputField>
            </div>
            <div className="sm:col-span-2">
              <InputField label="Watts" id={`w-${r.id}`}>
                <input id={`w-${r.id}`} type="number" min={0} value={r.watts} onChange={(e) => updateRow(r.id, 'watts', e.target.value)} className={INPUT_CLASS} />
              </InputField>
            </div>
            <div className="sm:col-span-2">
              <InputField label="Qty" id={`q-${r.id}`}>
                <input id={`q-${r.id}`} type="number" min={1} value={r.qty} onChange={(e) => updateRow(r.id, 'qty', e.target.value)} className={INPUT_CLASS} />
              </InputField>
            </div>
            <div className="sm:col-span-3">
              <InputField label="Hrs / Day" id={`h-${r.id}`}>
                <input id={`h-${r.id}`} type="number" min={0} max={24} step={0.5} value={r.hours} onChange={(e) => updateRow(r.id, 'hours', e.target.value)} className={INPUT_CLASS} />
              </InputField>
            </div>
            <div className="flex justify-end sm:col-span-1">
              <button
                type="button"
                aria-label={`Remove ${r.name}`}
                onClick={() => setRows((p) => p.filter((x) => x.id !== r.id))}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-white text-red-600 hover:bg-red-50 dark:border-red-900/50 dark:bg-[#1E1334]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <button
          type="button"
          onClick={() =>
            setRows((p) => [...p, { id: Date.now(), name: 'Appliance', watts: '60', qty: '1', hours: '4' }])
          }
          className="rtb-lavender-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white"
        >
          <Plus className="h-4 w-4" />
          Add Appliance
        </button>

        <div className="w-48">
          <InputField label={`Rate per kWh (${sym})`} id="pu-rate">
            <input id="pu-rate" type="number" min={0} step={0.1} value={rate} onChange={(e) => setRate(e.target.value)} className={INPUT_CLASS} />
          </InputField>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#7652C8]/15 bg-[#F1E9FF] p-4 dark:border-[#B99AF7]/25 dark:bg-[#2C1B4B]">
          <div className="text-xs font-bold text-[#7652C8] dark:text-[#B99AF7]">Daily Usage</div>
          <div className="mt-1 font-mono text-2xl font-extrabold text-[#24183B] dark:text-white">{totalDailyKwh.toFixed(3)} kWh</div>
        </div>
        <div className="rounded-2xl border border-[#7652C8]/15 bg-[#F1E9FF] p-4 dark:border-[#B99AF7]/25 dark:bg-[#2C1B4B]">
          <div className="text-xs font-bold text-[#7652C8] dark:text-[#B99AF7]">Monthly (30 Days)</div>
          <div className="mt-1 font-mono text-2xl font-extrabold text-[#24183B] dark:text-white">{monthlyKwh.toFixed(2)} kWh</div>
        </div>
        <div className="rounded-2xl border border-[#C88962]/30 bg-[#FFF3DF] p-4 dark:border-[#C88962]/40 dark:bg-[#3A2218]">
          <div className="text-xs font-bold text-[#713A24] dark:text-[#F5D6A6]">Est. Monthly Cost</div>
          <div className="mt-1 font-mono text-2xl font-extrabold text-[#713A24] dark:text-[#F5D6A6]">{sym}{(monthlyKwh * rVal).toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
 * MAIN DISPATCHER
 * ========================================================================= */
export function TechToolWorkspace({ tool }: { tool: UnifiedTool }) {
  const spec = TECH_TOOL_SPEC_MAP.get(tool.slug);
  if (!spec) {
    return <ValidationError message={`Configuration for ${tool.name} is unavailable.`} />;
  }

  switch (spec.slug) {
    case 'qr-code-generator':
      return <QrCodeWorkspace />;
    case 'password-generator':
      return <PasswordWorkspace />;
    case 'text-case-converter':
      return <TextCaseWorkspace />;
    case 'word-character-counter':
      return <WordCounterWorkspace />;
    case 'subnet-calculator':
      return <SubnetWorkspace />;
    case 'ip-address-info-tool':
      return <IpInfoWorkspace />;
    case 'binary-to-decimal-converter':
      return <RadixWorkspace />;
    case 'percentage-calculator':
      return <PercentageWorkspace />;
    case 'phone-screen-resolution-checker':
      return <ScreenResolutionWorkspace isLaptop={false} />;
    case 'laptop-display-resolution-checker':
      return <ScreenResolutionWorkspace isLaptop={true} />;
    case 'power-usage-calculator':
      return <PowerUsageWorkspace />;
    default:
      return <SchemaTechWorkspace spec={spec} />;
  }
}
