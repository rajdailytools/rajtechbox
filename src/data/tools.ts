import type { CategoryIconName } from './categories';

export type ToolSlug =
  | 'json-formatter'
  | 'json-validator'
  | 'html-formatter'
  | 'css-formatter'
  | 'javascript-formatter'
  | 'code-minifier'
  | 'html-minifier'
  | 'css-minifier'
  | 'javascript-minifier'
  | 'base64-encoder'
  | 'base64-decoder'
  | 'url-encoder'
  | 'url-decoder'
  | 'uuid-generator'
  | 'regex-tester'
  | 'timestamp-converter'
  | 'hash-generator'
  | 'color-code-converter';

export interface ToolInputFieldDoc {
  field: string;
  purpose: string;
  acceptedFormat: string;
}

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolCommonError {
  error: string;
  cause: string;
  fix: string;
}

export interface ToolDefinition {
  id: ToolSlug;
  name: string;
  slug: ToolSlug;
  primaryCategory: string;
  categories: string[];
  shortDescription: string;
  description: string;
  iconName: CategoryIconName;
  featured: boolean;
  popular: boolean;
  recentlyAdded: boolean;
  published: boolean;
  lastMod: string;
  keywords: string[];
  howToUse: string;
  steps: string[];
  inputFields: ToolInputFieldDoc[];
  exampleInput: string;
  exampleOutput: string;
  features: string[];
  commonErrors: ToolCommonError[];
  tips: string[];
  faqs: ToolFaq[];
  relatedToolSlugs: ToolSlug[];
  relatedArticleSlugs: string[];
  seoTitle: string;
  metaDescription: string;
}

export const TOOLS: ToolDefinition[] = [
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    slug: 'json-formatter',
    primaryCategory: 'json-and-data-tools',
    categories: ['json-and-data-tools', 'developer-tools', 'programming-tools'],
    shortDescription: 'Beautify, indent, sort keys, and inspect raw JSON payloads with real syntax validation.',
    description:
      'Format compact or unreadable JSON strings into cleanly indented structures directly in your browser. Choose 2-space, 4-space, or tab indentation, optionally sort object keys alphabetically, or minify back into a compact payload.',
    iconName: 'Database',
    featured: true,
    popular: true,
    recentlyAdded: false,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['json', 'format', 'beautify', 'pretty print', 'indent', 'api', 'payload'],
    howToUse:
      'Paste any valid JSON object or array into the input editor, choose your preferred indentation width, and click Format JSON. The formatter parses your input locally using the browser JSON parser and displays clean structured output.',
    steps: [
      'Paste raw or minified JSON into the Input JSON editor, or click Load Example to test immediately.',
      'Select indentation size (2 spaces, 4 spaces, or tabs) and optionally enable Sort Keys.',
      'Click Format JSON to beautify the structure, or Minify JSON to compress it into one line.',
      'Copy the formatted output to your clipboard or download it as a .json file.',
    ],
    inputFields: [
      { field: 'JSON Input', purpose: 'Raw JSON object, array, or API response to format.', acceptedFormat: 'Valid RFC 8259 JSON text' },
      { field: 'Indentation', purpose: 'Controls whitespace width per nesting level.', acceptedFormat: '2 Spaces, 4 Spaces, or Tab' },
      { field: 'Sort Keys', purpose: 'Alphabetically sorts object property names recursively.', acceptedFormat: 'Checkbox (On / Off)' },
    ],
    exampleInput: '{"platform":"RajTechBox","version":1,"features":["formatter","validator"],"clientSide":true}',
    exampleOutput: `{
  "platform": "RajTechBox",
  "version": 1,
  "features": [
    "formatter",
    "validator"
  ],
  "clientSide": true
}`,
    features: [
      'Strict RFC 8259 JSON parsing with exact syntax error diagnostics',
      '2-space, 4-space, and tab indentation presets',
      'Optional recursive alphabetical key sorting for clean diffs',
      'Instant character, line, and byte size statistics',
      '100% browser-side execution with zero server uploads',
    ],
    commonErrors: [
      { error: 'Trailing comma in object or array', cause: 'Standard JSON does not permit a comma after the final property or element.', fix: 'Remove the extra comma before the closing } or ].' },
      { error: 'Single quotes around keys or strings', cause: 'JSON requires double quotes (") for all property names and string values.', fix: 'Replace single quotes with standard double quotes.' },
      { error: 'Unexpected token or comment', cause: 'JavaScript comments (// or /* */) are not allowed in strict JSON.', fix: 'Remove comments before formatting.' },
    ],
    tips: [
      'Enable Sort Keys before comparing two large API responses in a diff tool.',
      'Use 2-space indentation for JavaScript and TypeScript configuration files.',
    ],
    faqs: [
      { question: 'Does the JSON Formatter upload my API payloads?', answer: 'No. All parsing and formatting runs strictly in your local browser memory via native JSON.parse and JSON.stringify.' },
      { question: 'Can I sort JSON keys without changing array order?', answer: 'Yes. The Sort Keys option recursively orders object keys alphabetically while preserving the exact order of array items.' },
    ],
    relatedToolSlugs: ['json-validator', 'code-minifier', 'javascript-formatter', 'base64-encoder'],
    relatedArticleSlugs: ['how-to-format-and-validate-json-online'],
    seoTitle: 'JSON Formatter Online — Free JSON Beautifier & Pretty Printer | RajTechBox.online',
    metaDescription: 'Format, beautify, indent, and sort JSON payloads locally in your browser with strict syntax validation on RajTechBox.online.',
  },
  {
    id: 'json-validator',
    name: 'JSON Validator',
    slug: 'json-validator',
    primaryCategory: 'json-and-data-tools',
    categories: ['json-and-data-tools', 'developer-tools', 'programming-tools'],
    shortDescription: 'Validate strict JSON syntax with exact error messages, line location, and structural stats.',
    description:
      'Check whether a JSON document conforms to the RFC 8259 specification. Inspect root type, nesting depth, key counts, and pinpoint exact syntax errors with line and column guidance.',
    iconName: 'ShieldCheck',
    featured: true,
    popular: true,
    recentlyAdded: false,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['json', 'validate', 'lint', 'syntax', 'checker', 'error', 'debug'],
    howToUse:
      'Enter or paste your JSON text into the validator panel and click Validate JSON. Valid payloads show a full structural summary; invalid payloads highlight the exact error message and approximate line and column.',
    steps: [
      'Paste the JSON payload you want to inspect into the editor.',
      'Click Validate JSON to run strict syntax analysis.',
      'Review the validation banner and structural summary (root type, keys, nesting depth, byte size).',
      'If an error appears, inspect the highlighted error position, fix the syntax, and re-validate.',
    ],
    inputFields: [
      { field: 'JSON Source', purpose: 'JSON text to check against strict JSON grammar.', acceptedFormat: 'Any JSON text string' },
    ],
    exampleInput: '{"service":"RajTechBox","status":"active","endpoints":["/tools","/categories"],"limits":{"rate":60}}',
    exampleOutput: 'Valid JSON — Root: Object · Keys: 5 · Max Depth: 2 · Size: 103 bytes',
    features: [
      'Real-time RFC 8259 compliance validation',
      'Actionable line and column error pinpointing when syntax fails',
      'Structural inspector reporting root type, key count, array items, and nesting depth',
      'One-click copy of formatted valid output',
    ],
    commonErrors: [
      { error: 'Expected property name or "}"', cause: 'Unquoted keys or a trailing comma inside an object.', fix: 'Wrap every key in double quotes and delete trailing commas.' },
      { error: 'Unterminated string', cause: 'An unescaped newline or missing closing quote inside a string.', fix: 'Escape newlines as \\n and close all double quotes.' },
    ],
    tips: [
      'Validate configuration files like package.json or tsconfig snippets before committing them.',
      'Use the error position indicator to jump directly to malformed brackets or commas.',
    ],
    faqs: [
      { question: 'Why does valid JavaScript object syntax sometimes fail JSON validation?', answer: 'JavaScript allows unquoted keys, single quotes, trailing commas, and comments, whereas strict JSON requires double-quoted keys and strings without comments or trailing commas.' },
      { question: 'Is there a file size cap?', answer: 'Validation runs locally in your browser, so it handles multi-megabyte JSON files smoothly without uploading anything.' },
    ],
    relatedToolSlugs: ['json-formatter', 'code-minifier', 'regex-tester', 'javascript-formatter'],
    relatedArticleSlugs: ['how-to-format-and-validate-json-online'],
    seoTitle: 'JSON Validator Online — Check & Debug JSON Syntax | RajTechBox.online',
    metaDescription: 'Validate JSON syntax online with exact error diagnostics, line/column reporting, and structural metrics. Runs 100% locally in your browser.',
  },
  {
    id: 'html-formatter',
    name: 'HTML Formatter',
    slug: 'html-formatter',
    primaryCategory: 'html-tools',
    categories: ['html-tools', 'web-development-utilities', 'programming-tools'],
    shortDescription: 'Beautify and indent messy or minified HTML markup into clean, readable source code.',
    description:
      'Turn single-line or inconsistently indented HTML documents into structured, cleanly nested markup with customizable indentation and inline script/style formatting.',
    iconName: 'FileCode',
    featured: true,
    popular: true,
    recentlyAdded: false,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['html', 'formatter', 'beautifier', 'indent', 'markup', 'clean html'],
    howToUse:
      'Paste your minified or unformatted HTML snippet into the input editor, choose 2-space, 4-space, or tab indentation, and click Format HTML to produce clean nested markup.',
    steps: [
      'Paste raw or minified HTML code into the Input HTML panel.',
      'Choose indentation size (2 spaces, 4 spaces, or tabs).',
      'Click Format HTML to neatly indent elements, attributes, and nested blocks.',
      'Copy or download the formatted HTML file.',
    ],
    inputFields: [
      { field: 'HTML Input', purpose: 'Raw or minified HTML document or snippet.', acceptedFormat: 'HTML5 markup' },
      { field: 'Indent Size', purpose: 'Spaces or tabs used per nested element level.', acceptedFormat: '2 Spaces, 4 Spaces, or Tab' },
    ],
    exampleInput: '<section class="card"><div class="head"><h2>RajTechBox</h2><p>Fast developer utilities.</p></div></section>',
    exampleOutput: `<section class="card">
  <div class="head">
    <h2>RajTechBox</h2>
    <p>Fast developer utilities.</p>
  </div>
</section>`,
    features: [
      'Powered by reliable HTML beautification rules',
      'Preserves text content inside preformatted and inline elements',
      'Formats embedded CSS and JavaScript blocks cleanly',
      'Instant copy and .html file download',
    ],
    commonErrors: [
      { error: 'Unexpected indentation depth', cause: 'Unclosed HTML tags such as missing </div> or </section>.', fix: 'Verify matching opening and closing tags in the formatted output.' },
    ],
    tips: [
      'Formatting minified third-party email templates or page snippets makes DOM debugging much faster.',
    ],
    faqs: [
      { question: 'Does formatting change how browsers render my HTML?', answer: 'Indentation adds whitespace between block tags while preserving inline and <pre> formatting carefully.' },
    ],
    relatedToolSlugs: ['html-minifier', 'css-formatter', 'javascript-formatter', 'code-minifier'],
    relatedArticleSlugs: ['how-to-use-online-html-css-and-javascript-tools'],
    seoTitle: 'HTML Formatter & Beautifier Online — Free Code Indenter | RajTechBox.online',
    metaDescription: 'Format and beautify messy or minified HTML code online with customizable indentation. Fast, free, client-side HTML formatter.',
  },
  {
    id: 'css-formatter',
    name: 'CSS Formatter',
    slug: 'css-formatter',
    primaryCategory: 'css-tools',
    categories: ['css-tools', 'web-development-utilities', 'programming-tools'],
    shortDescription: 'Format compressed or messy CSS stylesheets with clean rules, indentation, and spacing.',
    description:
      'Expand minified CSS bundles and organize selectors, media queries, keyframes, and declarations into readable stylesheets right inside your browser.',
    iconName: 'Paintbrush',
    featured: false,
    popular: true,
    recentlyAdded: false,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['css', 'formatter', 'beautifier', 'stylesheet', 'pretty css', 'indent'],
    howToUse:
      'Paste compressed or inconsistent CSS code into the input area, select your indentation preference, and click Format CSS.',
    steps: [
      'Paste raw or minified CSS rules into the input box.',
      'Select indentation width (2 spaces, 4 spaces, or tabs).',
      'Click Format CSS to generate neatly structured selectors and properties.',
      'Copy the clean stylesheet or download it as a .css file.',
    ],
    inputFields: [
      { field: 'CSS Input', purpose: 'Unformatted or minified CSS stylesheet.', acceptedFormat: 'Standard CSS3 syntax' },
      { field: 'Indent Size', purpose: 'Whitespace per block level.', acceptedFormat: '2 Spaces, 4 Spaces, or Tab' },
    ],
    exampleInput: '.btn{background:#2563eb;color:#fff;padding:10px 20px;border-radius:10px}@media(max-width:640px){.btn{width:100%}}',
    exampleOutput: `.btn {
  background: #2563eb;
  color: #fff;
  padding: 10px 20px;
  border-radius: 10px
}

@media(max-width:640px) {
  .btn {
    width: 100%
  }
}`,
    features: [
      'Clean formatting for selectors, nested @media queries, and @keyframes',
      'Configurable indentation spacing',
      'Instant line and byte counter',
      'Local browser execution without uploading stylesheets',
    ],
    commonErrors: [
      { error: 'Broken indentation inside rules', cause: 'Missing closing brace } or missing semicolon between declarations.', fix: 'Inspect the rule above the misalignment for unclosed braces.' },
    ],
    tips: [
      'Use CSS Formatter to inspect production bundles when debugging layout rules.',
    ],
    faqs: [
      { question: 'Does it support modern CSS variables and media queries?', answer: 'Yes, CSS custom properties (--var), @media queries, @supports, and grid/flexbox rules format cleanly.' },
    ],
    relatedToolSlugs: ['css-minifier', 'html-formatter', 'color-code-converter', 'code-minifier'],
    relatedArticleSlugs: ['how-to-use-online-html-css-and-javascript-tools'],
    seoTitle: 'CSS Formatter & Beautifier Online — Clean Stylesheets | RajTechBox.online',
    metaDescription: 'Format and beautify minified or messy CSS stylesheets online with clean indentation and spacing. 100% browser-based.',
  },
  {
    id: 'javascript-formatter',
    name: 'JavaScript Formatter',
    slug: 'javascript-formatter',
    primaryCategory: 'javascript-tools',
    categories: ['javascript-tools', 'programming-tools', 'web-development-utilities'],
    shortDescription: 'Beautify minified or tangled JavaScript code into clean, readable ES6+ syntax.',
    description:
      'Reformat compact or poorly indented JavaScript functions, classes, arrow functions, and modules with clear spacing and consistent indentation in your browser.',
    iconName: 'Braces',
    featured: true,
    popular: true,
    recentlyAdded: false,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['javascript', 'js', 'formatter', 'beautifier', 'pretty print', 'es6'],
    howToUse:
      'Paste any JavaScript snippet or minified bundle into the editor, select indentation width, and click Format JavaScript.',
    steps: [
      'Paste raw or minified JavaScript code into the input editor.',
      'Pick 2 spaces, 4 spaces, or tabs for indentation.',
      'Click Format JavaScript to produce clean, readable code.',
      'Copy or download the beautified .js output.',
    ],
    inputFields: [
      { field: 'JavaScript Input', purpose: 'JavaScript source code to beautify.', acceptedFormat: 'ES5 / ES6+ JavaScript' },
      { field: 'Indent Size', purpose: 'Spaces or tabs per block.', acceptedFormat: '2 Spaces, 4 Spaces, or Tab' },
    ],
    exampleInput: 'function greet(name){const msg=`Hello, ${name}!`;return {ok:true,msg};}',
    exampleOutput: `function greet(name) {
  const msg = \`Hello, \${name}!\`;
  return {
    ok: true,
    msg
  };
}`,
    features: [
      'Handles modern ES6+ arrow functions, template literals, classes, and async/await',
      'Configurable indentation width',
      'Preserves string literals and regular expressions accurately',
      'Runs entirely offline in your browser',
    ],
    commonErrors: [
      { error: 'Unexpected formatting near JSX or syntax typos', cause: 'Unclosed parentheses or braces in the source snippet.', fix: 'Verify matching brackets and quotes in the input code.' },
    ],
    tips: [
      'Format minified client scripts before reviewing control flow or debugging production errors.',
    ],
    faqs: [
      { question: 'Does formatting execute my JavaScript code?', answer: 'Never. The formatter only tokenizes and reformats text without executing eval or running scripts.' },
    ],
    relatedToolSlugs: ['javascript-minifier', 'json-formatter', 'code-minifier', 'regex-tester'],
    relatedArticleSlugs: ['how-to-use-online-html-css-and-javascript-tools'],
    seoTitle: 'JavaScript Formatter & Beautifier Online | RajTechBox.online',
    metaDescription: 'Beautify and indent minified JavaScript code online safely without executing scripts. Fast client-side JS formatter.',
  },
  {
    id: 'code-minifier',
    name: 'Code Minifier',
    slug: 'code-minifier',
    primaryCategory: 'programming-tools',
    categories: ['programming-tools', 'developer-tools', 'html-tools', 'css-tools', 'javascript-tools', 'json-and-data-tools', 'web-development-utilities'],
    shortDescription: 'All-in-one minifier for HTML, CSS, JavaScript, and JSON with live byte-savings readout.',
    description:
      'Compress HTML, CSS, JavaScript, or JSON from a single unified workspace. Removes redundant whitespace and comments safely while reporting exact original bytes, minified bytes, and percentage saved.',
    iconName: 'Terminal',
    featured: true,
    popular: true,
    recentlyAdded: true,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['code minifier', 'minify', 'compress', 'html', 'css', 'javascript', 'json'],
    howToUse:
      'Choose the source language (HTML, CSS, JavaScript, or JSON), paste your formatted code, and click Minify Code to shrink payload size and view byte savings.',
    steps: [
      'Select your language tab: HTML, CSS, JavaScript, or JSON.',
      'Paste formatted source code into the input editor.',
      'Click Minify Code to strip comments and superfluous whitespace.',
      'Inspect the compression ratio and copy or download the minified result.',
    ],
    inputFields: [
      { field: 'Language Mode', purpose: 'Selects the appropriate tokenizer and minification rules.', acceptedFormat: 'HTML, CSS, JavaScript, or JSON' },
      { field: 'Source Code', purpose: 'Formatted code to compress.', acceptedFormat: 'Valid code in selected language' },
    ],
    exampleInput: `/* Primary button style */
.cta-button {
  background-color: #2563EB;
  color: #FFFFFF;
  padding: 12px 24px;
}`,
    exampleOutput: '.cta-button{background-color:#2563EB;color:#FFFFFF;padding:12px 24px}',
    features: [
      'Unified multi-language support for HTML, CSS, JavaScript, and JSON',
      'String, regex, and preformatted block preservation during minification',
      'Real-time original vs. minified byte count and percentage saved metrics',
      'Instant copy and download with appropriate file extension',
    ],
    commonErrors: [
      { error: 'Wrong language mode selected', cause: 'Minifying CSS with JSON mode selected triggers a JSON parse error.', fix: 'Select the matching language tab before minifying.' },
    ],
    tips: [
      'Always keep an unminified source copy in version control and minify only deployment artifacts.',
    ],
    faqs: [
      { question: 'How much size does minification save?', answer: 'Depending on comments and indentation, minification typically reduces raw source size by 15% to 50% before gzip or Brotli compression.' },
    ],
    relatedToolSlugs: ['html-minifier', 'css-minifier', 'javascript-minifier', 'json-formatter'],
    relatedArticleSlugs: ['how-to-use-online-html-css-and-javascript-tools'],
    seoTitle: 'Online Code Minifier — Minify HTML, CSS, JS & JSON | RajTechBox.online',
    metaDescription: 'Compress HTML, CSS, JavaScript, and JSON code in one fast browser-based Code Minifier with exact byte savings.',
  },
  {
    id: 'html-minifier',
    name: 'HTML Minifier',
    slug: 'html-minifier',
    primaryCategory: 'html-tools',
    categories: ['html-tools', 'web-development-utilities', 'programming-tools'],
    shortDescription: 'Compress HTML markup by stripping comments and excess whitespace while preserving preformatted blocks.',
    description:
      'Reduce HTML document weight for faster page delivery. Removes HTML comments and collapses inter-tag whitespace while carefully preserving <pre>, <code>, <textarea>, <script>, and <style> content.',
    iconName: 'FileCode',
    featured: false,
    popular: false,
    recentlyAdded: true,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['html minifier', 'compress html', 'minify html', 'optimize markup'],
    howToUse:
      'Paste formatted HTML into the input box, configure optional comment removal, and click Minify HTML to compress your markup.',
    steps: [
      'Paste formatted HTML into the Input HTML panel.',
      'Choose whether to strip HTML comments (enabled by default).',
      'Click Minify HTML to compress inter-tag whitespace and measure byte savings.',
      'Copy or download the minified HTML output.',
    ],
    inputFields: [
      { field: 'HTML Input', purpose: 'Formatted HTML markup to compress.', acceptedFormat: 'HTML5 text' },
      { field: 'Remove Comments', purpose: 'Strips <!-- ... --> comments when checked.', acceptedFormat: 'Checkbox (On / Off)' },
    ],
    exampleInput: `<!-- Hero card -->
<div class="hero">
  <h1>Build Smarter</h1>
  <p>Fast online tools.</p>
</div>`,
    exampleOutput: '<div class="hero"><h1>Build Smarter</h1><p>Fast online tools.</p></div>',
    features: [
      'Preserves content inside <pre>, <textarea>, <script>, and <style> tags',
      'Optional HTML comment stripping',
      'Exact before/after byte count and percentage saved',
      'Runs completely inside your browser',
    ],
    commonErrors: [
      { error: 'Inline spacing changes between adjacent inline elements', cause: 'Collapsing all inter-tag spaces can merge text between adjacent spans.', fix: 'Review inline links or spans where deliberate spacing is required.' },
    ],
    tips: [
      'Use HTML Minifier for standalone landing snippets, HTML emails, or embedded widgets.',
    ],
    faqs: [
      { question: 'Are <pre> code blocks kept intact?', answer: 'Yes. Content inside <pre> and <textarea> tags is protected from whitespace collapsing.' },
    ],
    relatedToolSlugs: ['html-formatter', 'css-minifier', 'javascript-minifier', 'code-minifier'],
    relatedArticleSlugs: ['how-to-use-online-html-css-and-javascript-tools'],
    seoTitle: 'HTML Minifier Online — Compress HTML Code Free | RajTechBox.online',
    metaDescription: 'Minify HTML markup online by removing comments and extra whitespace while preserving preformatted blocks. Free client-side HTML compressor.',
  },
  {
    id: 'css-minifier',
    name: 'CSS Minifier',
    slug: 'css-minifier',
    primaryCategory: 'css-tools',
    categories: ['css-tools', 'web-development-utilities', 'programming-tools'],
    shortDescription: 'Shrink CSS stylesheets by removing comments, newlines, and unnecessary whitespace safely.',
    description:
      'Optimize CSS bundles for production websites. Strips block comments, redundant spaces around punctuation, and trailing semicolons before closing braces while preserving quoted strings and calc() spacing.',
    iconName: 'Paintbrush',
    featured: false,
    popular: false,
    recentlyAdded: true,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['css minifier', 'compress css', 'minify stylesheet', 'optimize css'],
    howToUse:
      'Paste your CSS stylesheet into the input editor and click Minify CSS to compress rules and view byte savings immediately.',
    steps: [
      'Paste readable CSS code into the Input CSS editor.',
      'Click Minify CSS to remove comments and unnecessary whitespace.',
      'Review original size, compressed size, and percentage saved.',
      'Copy the compact CSS or download it as a .min.css file.',
    ],
    inputFields: [
      { field: 'CSS Input', purpose: 'Uncompressed CSS stylesheet.', acceptedFormat: 'Standard CSS3 rules' },
    ],
    exampleInput: `/* Navigation bar */
.nav {
  display: flex;
  gap: 16px;
  padding: 12px 24px;
}`,
    exampleOutput: '.nav{display:flex;gap:16px;padding:12px 24px}',
    features: [
      'Preserves quoted font names, URLs, and calc() operator spacing',
      'Removes CSS block comments and redundant semicolons',
      'Live byte-savings calculation',
      'One-click copy and .min.css download',
    ],
    commonErrors: [
      { error: 'calc() expressions need spaces around + and -', cause: 'CSS specification requires spaces around addition and subtraction inside calc().', fix: 'Our minifier preserves spaces inside calc() automatically.' },
    ],
    tips: [
      'Pair CSS Minifier with CSS Formatter whenever you need to inspect and re-compress critical inline CSS.',
    ],
    faqs: [
      { question: 'Does CSS minification change selector specificity?', answer: 'No. Selector names, declaration order, and cascade specificity remain unchanged.' },
    ],
    relatedToolSlugs: ['css-formatter', 'html-minifier', 'javascript-minifier', 'code-minifier'],
    relatedArticleSlugs: ['how-to-use-online-html-css-and-javascript-tools'],
    seoTitle: 'CSS Minifier Online — Compress CSS Stylesheets Free | RajTechBox.online',
    metaDescription: 'Minify CSS stylesheets instantly in your browser. Strip comments and excess whitespace while preserving valid CSS rules and calc() spacing.',
  },
  {
    id: 'javascript-minifier',
    name: 'JavaScript Minifier',
    slug: 'javascript-minifier',
    primaryCategory: 'javascript-tools',
    categories: ['javascript-tools', 'programming-tools', 'web-development-utilities'],
    shortDescription: 'Minify JavaScript code by safely stripping comments and redundant whitespace in your browser.',
    description:
      'Compress JavaScript snippets cleanly using a lexer-aware browser minifier that preserves string literals, template literals, and regular expression literals while stripping comments and unnecessary spaces.',
    iconName: 'Braces',
    featured: false,
    popular: true,
    recentlyAdded: true,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['javascript minifier', 'js minifier', 'compress js', 'minify javascript'],
    howToUse:
      'Paste formatted JavaScript into the input area and click Minify JavaScript. The tokenizer safely strips comments and extra whitespace without corrupting string or regex literals.',
    steps: [
      'Paste JavaScript source code into the Input JavaScript panel.',
      'Click Minify JavaScript to strip comments and compact whitespace.',
      'Inspect the size reduction metrics and verify the minified output.',
      'Copy or download the output as a .min.js file.',
    ],
    inputFields: [
      { field: 'JavaScript Input', purpose: 'JavaScript code to minify.', acceptedFormat: 'Valid JavaScript (ES5/ES6+)' },
    ],
    exampleInput: `// Calculate sum
function add(a, b) {
  const total = a + b;
  return total;
}`,
    exampleOutput: 'function add(a,b){const total=a+b;return total;}',
    features: [
      'Lexer-aware preservation of single, double, template strings, and regex literals',
      'Strips single-line (//) and multi-line (/* */) comments safely',
      'Preserves required spaces between identifiers and keywords',
      'Instant byte savings counter and .min.js export',
    ],
    commonErrors: [
      { error: 'Missing semicolons when relying on ASI', cause: 'Code without semicolons at statement endings can merge lines unexpectedly if newlines are removed.', fix: 'Use explicit semicolons or test minified output; our minifier preserves statement-ending line breaks where needed.' },
    ],
    tips: [
      'Always use semicolons at the end of JavaScript statements before aggressive single-line minification.',
    ],
    faqs: [
      { question: 'Does this tool rename my variable names?', answer: 'No. It performs safe whitespace and comment minification without mangling variable or function names, keeping stack traces readable.' },
    ],
    relatedToolSlugs: ['javascript-formatter', 'code-minifier', 'css-minifier', 'html-minifier'],
    relatedArticleSlugs: ['how-to-use-online-html-css-and-javascript-tools'],
    seoTitle: 'JavaScript Minifier Online — Compress JS Code Free | RajTechBox.online',
    metaDescription: 'Minify JavaScript code safely in your browser. Strips comments and excess whitespace while preserving strings and template literals.',
  },
  {
    id: 'base64-encoder',
    name: 'Base64 Encoder',
    slug: 'base64-encoder',
    primaryCategory: 'encoding-and-decoding',
    categories: ['encoding-and-decoding', 'text-utilities', 'security-and-hash-tools', 'number-and-conversion-tools'],
    shortDescription: 'Encode plain text and full UTF-8 Unicode strings into standard or URL-safe Base64.',
    description:
      'Convert plain text, JSON, emojis, and international UTF-8 characters into valid Base64 strings without character corruption. Supports standard RFC 4648 Base64 and URL-safe Base64.',
    iconName: 'Binary',
    featured: true,
    popular: true,
    recentlyAdded: false,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['base64', 'encode', 'utf-8', 'text to base64', 'url safe base64'],
    howToUse:
      'Type or paste any UTF-8 text into the input editor, optionally toggle URL-Safe mode (for JWTs and query strings), and click Encode to Base64.',
    steps: [
      'Enter plain text, JSON, or Unicode characters into the input box.',
      'Optional: Enable URL-Safe Base64 to replace + and / with - and _ and omit padding.',
      'Click Encode to Base64 to generate the encoded string.',
      'Copy the Base64 result with one click.',
    ],
    inputFields: [
      { field: 'Plain Text Input', purpose: 'UTF-8 text string to encode.', acceptedFormat: 'Any UTF-8 string including emojis and scripts' },
      { field: 'URL-Safe Mode', purpose: 'Uses RFC 4648 URL-safe alphabet (- and _).', acceptedFormat: 'Checkbox (On / Off)' },
    ],
    exampleInput: 'RajTechBox.online — Build Smarter!',
    exampleOutput: 'UmFqVGVjaEJveC5vbmxpbmUg4oCUIEJ1aWxkIFNtYXJ0ZXIh',
    features: [
      'Full UTF-8 multi-byte support using TextEncoder (no Latin-1 crashes)',
      'Standard Base64 and URL-Safe Base64 modes',
      'Instant byte and character length comparison',
      'Zero data sent over the network',
    ],
    commonErrors: [
      { error: 'Confusing encoding with encryption', cause: 'Base64 is reversible encoding, not cryptographic security.', fix: 'Never use Base64 alone to protect secrets; use proper encryption or hashing.' },
    ],
    tips: [
      'Use URL-Safe Base64 when passing encoded tokens inside URL paths or query parameters.',
    ],
    faqs: [
      { question: 'Why does standard window.btoa fail on emojis or Hindi/Unicode text?', answer: 'Native btoa expects single-byte Latin-1 characters. RajTechBox encodes strings to UTF-8 bytes first via TextEncoder before applying Base64.' },
    ],
    relatedToolSlugs: ['base64-decoder', 'url-encoder', 'hash-generator', 'json-formatter'],
    relatedArticleSlugs: ['how-to-encode-and-decode-base64-text'],
    seoTitle: 'Base64 Encoder Online — UTF-8 & URL-Safe Base64 | RajTechBox.online',
    metaDescription: 'Encode UTF-8 text, Unicode, and JSON into standard or URL-safe Base64 locally in your browser on RajTechBox.online.',
  },
  {
    id: 'base64-decoder',
    name: 'Base64 Decoder',
    slug: 'base64-decoder',
    primaryCategory: 'encoding-and-decoding',
    categories: ['encoding-and-decoding', 'text-utilities', 'security-and-hash-tools', 'number-and-conversion-tools'],
    shortDescription: 'Decode standard and URL-safe Base64 strings back into clean UTF-8 text with error checking.',
    description:
      'Convert Base64-encoded strings back into human-readable UTF-8 text instantly. Automatically handles URL-safe Base64 variants, missing padding, and whitespace while catching invalid Base64 characters.',
    iconName: 'Binary',
    featured: false,
    popular: true,
    recentlyAdded: false,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['base64', 'decode', 'base64 to text', 'utf-8 decoder', 'jwt payload'],
    howToUse:
      'Paste a Base64 or URL-safe Base64 string into the input box and click Decode Base64 to recover the original UTF-8 text.',
    steps: [
      'Paste the Base64 string into the input panel.',
      'Click Decode Base64 to normalize URL-safe characters, restore padding, and decode UTF-8 bytes.',
      'Inspect the decoded output or copy it directly to your clipboard.',
    ],
    inputFields: [
      { field: 'Base64 Input', purpose: 'Encoded Base64 or Base64URL string.', acceptedFormat: 'Valid Base64 characters (A-Z, a-z, 0-9, +, /, -, _, =)' },
    ],
    exampleInput: 'UmFqVGVjaEJveC5vbmxpbmUg4oCUIEJ1aWxkIFNtYXJ0ZXIh',
    exampleOutput: 'RajTechBox.online — Build Smarter!',
    features: [
      'Accurate UTF-8 multi-byte decoding via TextDecoder',
      'Automatic URL-safe Base64 (- and _) normalization and padding repair',
      'Clear validation error messages for malformed inputs',
      'Runs 100% locally in your browser',
    ],
    commonErrors: [
      { error: 'Invalid Base64 character detected', cause: 'Input contains symbols outside the Base64 alphabet or truncated text.', fix: 'Ensure you copied the complete Base64 string without surrounding quotes or prefixes like data:text/plain;base64,.' },
    ],
    tips: [
      'If decoding a JWT payload, paste only the middle segment between the two dots (.).',
    ],
    faqs: [
      { question: 'Does it support URL-safe Base64 without = padding?', answer: 'Yes. The decoder automatically converts - and _ characters and restores missing = padding before decoding.' },
    ],
    relatedToolSlugs: ['base64-encoder', 'url-decoder', 'json-formatter', 'hash-generator'],
    relatedArticleSlugs: ['how-to-encode-and-decode-base64-text'],
    seoTitle: 'Base64 Decoder Online — Decode UTF-8 & URL-Safe Base64 | RajTechBox.online',
    metaDescription: 'Decode standard and URL-safe Base64 strings back into accurate UTF-8 text locally in your browser with validation.',
  },
  {
    id: 'url-encoder',
    name: 'URL Encoder',
    slug: 'url-encoder',
    primaryCategory: 'url-utilities',
    categories: ['url-utilities', 'encoding-and-decoding', 'web-development-utilities', 'text-utilities'],
    shortDescription: 'Percent-encode query parameters or full URLs safely using standard browser URL encoding.',
    description:
      'Encode reserved characters, spaces, and Unicode text for safe transmission in URLs and query strings. Switch cleanly between Component mode (encodeURIComponent) and Full URL mode (encodeURI).',
    iconName: 'Link2',
    featured: false,
    popular: true,
    recentlyAdded: false,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['url encode', 'percent encoding', 'encodeURIComponent', 'query string'],
    howToUse:
      'Enter text or a URL, choose Component Encoding (recommended for query parameter values) or Full URI Encoding (preserves ://, /, ?, &), and click Encode URL.',
    steps: [
      'Paste the raw text, query parameter value, or URL into the input box.',
      'Choose Component Mode (encodeURIComponent) or Full URL Mode (encodeURI).',
      'Click Encode URL to generate the percent-encoded string.',
      'Copy the encoded output with one click.',
    ],
    inputFields: [
      { field: 'Text / URL Input', purpose: 'String or URL to percent-encode.', acceptedFormat: 'Any UTF-8 text or URL' },
      { field: 'Encoding Mode', purpose: 'Controls whether structural URL characters (:/?&=) are encoded.', acceptedFormat: 'Component or Full URL' },
    ],
    exampleInput: 'https://rajtechbox.online/tools?q=json & regex&lang=en',
    exampleOutput: 'https%3A%2F%2Frajtechbox.online%2Ftools%3Fq%3Djson%20%26%20regex%26lang%3Den',
    features: [
      'Supports both encodeURIComponent and encodeURI standards',
      'Optional + space encoding for application/x-www-form-urlencoded values',
      'Handles international Unicode characters cleanly',
      '100% browser-native execution',
    ],
    commonErrors: [
      { error: 'Broken URL after encoding full link with Component Mode', cause: 'encodeURIComponent encodes : and / as %3A and %2F.', fix: 'Use Full URL mode (encodeURI) for complete URLs, and Component Mode for query parameter values.' },
    ],
    tips: [
      'Always encode redirect URLs with Component Mode before placing them inside a ?redirect= parameter.',
    ],
    faqs: [
      { question: 'What is the difference between encodeURIComponent and encodeURI?', answer: 'encodeURI preserves URL structure symbols like :, /, ?, &, and =, while encodeURIComponent encodes them so a value can be safely embedded inside a query parameter.' },
    ],
    relatedToolSlugs: ['url-decoder', 'base64-encoder', 'regex-tester', 'html-formatter'],
    relatedArticleSlugs: ['what-are-developer-tools-complete-beginners-guide'],
    seoTitle: 'URL Encoder Online — Free Percent-Encoding Tool | RajTechBox.online',
    metaDescription: 'Encode query parameters and full URLs using standard encodeURIComponent and encodeURI modes locally in your browser.',
  },
  {
    id: 'url-decoder',
    name: 'URL Decoder',
    slug: 'url-decoder',
    primaryCategory: 'url-utilities',
    categories: ['url-utilities', 'encoding-and-decoding', 'web-development-utilities', 'text-utilities'],
    shortDescription: 'Decode percent-encoded URLs and inspect parsed query parameters in a clean table.',
    description:
      'Turn unreadable %20 and %2F percent-encoded strings back into clean human-readable URLs and text. When a full URL is detected, automatically breaks down protocol, host, path, and query parameters.',
    iconName: 'Link2',
    featured: false,
    popular: false,
    recentlyAdded: false,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['url decode', 'percent decode', 'decodeURIComponent', 'query parser'],
    howToUse:
      'Paste any percent-encoded string or URL into the input box and click Decode URL. Toggle form-style + decoding if spaces were encoded as plus signs.',
    steps: [
      'Paste the encoded URL or query string into the input box.',
      'Optional: Enable Decode "+" as space for HTML form query strings.',
      'Click Decode URL to view clean decoded text and parsed URL parameters.',
      'Copy the decoded result to your clipboard.',
    ],
    inputFields: [
      { field: 'Encoded URL Input', purpose: 'Percent-encoded URL or text.', acceptedFormat: 'Valid percent-encoded string' },
      { field: 'Decode + as Space', purpose: 'Converts + symbols to spaces before decoding.', acceptedFormat: 'Checkbox (On / Off)' },
    ],
    exampleInput: 'https%3A%2F%2Frajtechbox.online%2Ftools%3Fcategory%3Ddeveloper%2520tools%26sort%3Dpopular',
    exampleOutput: 'https://rajtechbox.online/tools?category=developer%20tools&sort=popular',
    features: [
      'Supports standard decodeURIComponent and form-encoded + spaces',
      'Automatic query parameter breakdown table for valid URLs',
      'Graceful URIError handling for incomplete % sequences',
      'Client-side only — never logs your links',
    ],
    commonErrors: [
      { error: 'Malformed URI sequence (URIError)', cause: 'A stray % character is not followed by two valid hexadecimal digits.', fix: 'Check for unencoded % symbols like 100% and replace with %25.' },
    ],
    tips: [
      'Double-encoded URLs (such as %2520) can be decoded twice to reveal the final plain string.',
    ],
    faqs: [
      { question: 'Why do some URLs have + instead of %20?', answer: 'HTML forms using application/x-www-form-urlencoded encode spaces as + in query strings. Enable the Decode + as Space option to handle them.' },
    ],
    relatedToolSlugs: ['url-encoder', 'base64-decoder', 'regex-tester', 'json-formatter'],
    relatedArticleSlugs: ['what-are-developer-tools-complete-beginners-guide'],
    seoTitle: 'URL Decoder Online — Decode Percent-Encoded URLs | RajTechBox.online',
    metaDescription: 'Decode percent-encoded URLs and query parameters online with automatic URL component parsing on RajTechBox.online.',
  },
  {
    id: 'uuid-generator',
    name: 'UUID Generator',
    slug: 'uuid-generator',
    primaryCategory: 'developer-tools',
    categories: ['developer-tools', 'security-and-hash-tools', 'programming-tools'],
    shortDescription: 'Generate cryptographically secure random UUID v4 identifiers individually or in bulk.',
    description:
      'Create RFC 4122 Version 4 universally unique identifiers powered by the browser Web Crypto API (crypto.randomUUID). Generate between 1 and 100 UUIDs at once with uppercase, hyphenless, or URN formatting.',
    iconName: 'ShieldCheck',
    featured: true,
    popular: true,
    recentlyAdded: false,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['uuid', 'guid', 'uuid v4', 'random id', 'crypto.randomUUID', 'generator'],
    howToUse:
      'Select how many UUIDs you need (1 to 100), pick your formatting preferences (uppercase, remove hyphens, or wrap in urn:uuid:), and click Generate UUIDs.',
    steps: [
      'Choose the quantity of UUID v4 identifiers to generate (1–100).',
      'Optionally toggle Uppercase, Remove Hyphens, or URN Prefix.',
      'Click Generate UUIDs to create fresh cryptographically random identifiers.',
      'Copy individual UUIDs or copy/download the entire batch.',
    ],
    inputFields: [
      { field: 'Quantity', purpose: 'Number of UUIDs to generate in one batch.', acceptedFormat: 'Integer from 1 to 100' },
      { field: 'Format Options', purpose: 'Customize casing, hyphens, and urn:uuid: prefix.', acceptedFormat: 'Checkboxes' },
    ],
    exampleInput: 'Quantity: 3 · Format: Standard Lowercase UUID v4',
    exampleOutput: `550e8400-e29b-41d4-a716-446655440000
9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d
1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed`,
    features: [
      'Uses cryptographically strong browser crypto.randomUUID() / crypto.getRandomValues()',
      'Bulk generation up to 100 UUIDs per click',
      'Uppercase, compact (no hyphens), and URN prefix formatting',
      'Copy single ID or copy all IDs as newline-separated list',
    ],
    commonErrors: [
      { error: 'Using non-secure Math.random() IDs in production', cause: 'Pseudo-random IDs can collide under high load.', fix: 'This generator always uses the browser Web Crypto CSPRNG.' },
    ],
    tips: [
      'Remove hyphens when you need compact 32-character hex identifiers for database keys or filenames.',
    ],
    faqs: [
      { question: 'Are these UUIDs truly random and RFC 4122 compliant?', answer: 'Yes. Version 4 UUIDs use 122 cryptographically random bits from your browser Web Crypto API with standard version (4) and variant bits.' },
    ],
    relatedToolSlugs: ['hash-generator', 'timestamp-converter', 'json-formatter', 'regex-tester'],
    relatedArticleSlugs: ['what-are-developer-tools-complete-beginners-guide'],
    seoTitle: 'UUID Generator Online — Secure Random UUID v4 / GUID | RajTechBox.online',
    metaDescription: 'Generate cryptographically secure UUID v4 / GUID identifiers online in bulk using the Web Crypto API. Free, instant, private.',
  },
  {
    id: 'regex-tester',
    name: 'Regex Tester',
    slug: 'regex-tester',
    primaryCategory: 'regex-tools',
    categories: ['regex-tools', 'developer-tools', 'programming-tools', 'text-utilities'],
    shortDescription: 'Test JavaScript regular expressions with real-time match highlighting, flags, and capture groups.',
    description:
      'Build and debug regular expressions interactively. Toggle g, i, m, s, and u flags, inspect live highlighted matches inside your test text, view capture groups and indices, and read clear explanations for invalid patterns.',
    iconName: 'Regex',
    featured: true,
    popular: true,
    recentlyAdded: true,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['regex', 'regular expression', 'tester', 'debugger', 'pattern', 'capture groups'],
    howToUse:
      'Type a regular expression pattern without outer slashes, select your desired flags (such as g and i), and enter sample text. Matches update immediately with highlight markers and a detailed match table.',
    steps: [
      'Enter your regular expression pattern in the Pattern field (or pick a quick preset).',
      'Toggle flags: g (global), i (case-insensitive), m (multiline), s (dotAll), u (unicode).',
      'Paste or type sample text into the Test String area.',
      'Inspect highlighted matches, match count, character index positions, and capture groups.',
    ],
    inputFields: [
      { field: 'Regex Pattern', purpose: 'JavaScript regular expression body (without leading/trailing /).', acceptedFormat: 'Valid ECMAScript RegExp pattern' },
      { field: 'Flags', purpose: 'Modifies matching behavior.', acceptedFormat: 'Combination of g, i, m, s, u' },
      { field: 'Test String', purpose: 'Text evaluated against your pattern.', acceptedFormat: 'Any single or multi-line text' },
    ],
    exampleInput: 'Pattern: ([a-zA-Z0-9._-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})  |  Flags: g\nText: Contact rajtoolboxofficial@gmail.com or dev@rajtechbox.online',
    exampleOutput: '2 matches found:\n1. rajtoolboxofficial@gmail.com (Group 1: rajtoolboxofficial, Group 2: gmail.com)\n2. dev@rajtechbox.online (Group 1: dev, Group 2: rajtechbox.online)',
    features: [
      'Live highlighted match preview with zero-length match loop protection',
      'Complete match breakdown table with indices and numbered/named capture groups',
      'Clear syntax error diagnostics explaining invalid regex patterns',
      'Built-in presets for Email, URL, Hex Color, and ISO Date patterns',
    ],
    commonErrors: [
      { error: 'Invalid regular expression: Unterminated group', cause: 'An opening parenthesis ( or bracket [ was not closed.', fix: 'Close the group with ) or escape a literal bracket as \\(.' },
      { error: 'Nothing to repeat', cause: 'A quantifier (*, +, ?) appears at the start of a pattern or right after another quantifier.', fix: 'Ensure quantifiers follow a character, class, or group.' },
    ],
    tips: [
      'Enable the g flag to find every occurrence in the test string rather than stopping at the first match.',
    ],
    faqs: [
      { question: 'Which regex engine does this tester use?', answer: 'It uses your browser native ECMAScript (JavaScript) RegExp engine, so behavior matches modern browsers and Node.js.' },
    ],
    relatedToolSlugs: ['json-validator', 'url-encoder', 'javascript-formatter', 'uuid-generator'],
    relatedArticleSlugs: ['what-are-developer-tools-complete-beginners-guide'],
    seoTitle: 'Regex Tester Online — Debug Regular Expressions Live | RajTechBox.online',
    metaDescription: 'Test and debug JavaScript regular expressions online with live match highlighting, capture group tables, and syntax error explanations.',
  },
  {
    id: 'timestamp-converter',
    name: 'Timestamp Converter',
    slug: 'timestamp-converter',
    primaryCategory: 'date-and-time-utilities',
    categories: ['date-and-time-utilities', 'developer-tools', 'number-and-conversion-tools'],
    shortDescription: 'Convert Unix timestamps (seconds or milliseconds) to human-readable dates across timezones.',
    description:
      'Translate Unix epoch values cleanly between seconds (10-digit) and milliseconds (13-digit), view formatted dates in any major IANA timezone or UTC, and convert calendar dates back into Unix timestamps.',
    iconName: 'Clock',
    featured: false,
    popular: true,
    recentlyAdded: true,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['unix timestamp', 'epoch converter', 'milliseconds', 'seconds', 'timezone', 'iso 8601'],
    howToUse:
      'Paste a Unix timestamp, select whether it represents Seconds or Milliseconds (or use Auto-Detect), and choose your target timezone. You can also enter a calendar date and time to generate its Unix epoch value.',
    steps: [
      'Enter a Unix timestamp (e.g., 1700000000 for seconds or 1700000000000 for milliseconds).',
      'Confirm the unit selector: Auto-Detect, Seconds (s), or Milliseconds (ms).',
      'Select your desired timezone (Local, UTC, Asia/Kolkata, America/New_York, Europe/London, etc.).',
      'Use the Date-to-Timestamp section below to convert a calendar date back to Unix seconds and milliseconds.',
    ],
    inputFields: [
      { field: 'Unix Timestamp', purpose: 'Integer epoch time value to convert.', acceptedFormat: 'Positive or negative integer (seconds or milliseconds)' },
      { field: 'Unit Selector', purpose: 'Distinguishes 10-digit seconds from 13-digit milliseconds.', acceptedFormat: 'Auto-Detect, Seconds, or Milliseconds' },
      { field: 'Timezone', purpose: 'Target IANA timezone for human-readable output.', acceptedFormat: 'Local browser timezone, UTC, or global IANA zones' },
    ],
    exampleInput: 'Timestamp: 1735689600 (Seconds) · Timezone: UTC',
    exampleOutput: 'UTC / ISO 8601: 2025-01-01T00:00:00.000Z · Seconds: 1735689600 · Milliseconds: 1735689600000',
    features: [
      'Explicit distinction between Unix Seconds (s) and Milliseconds (ms)',
      'Live current Unix epoch clock with one-click Use Current Time button',
      'Full IANA timezone conversion using browser Intl.DateTimeFormat',
      'Bidirectional Date & Time → Unix Epoch converter',
    ],
    commonErrors: [
      { error: 'Year displays as 1970 or 56000+', cause: 'Seconds were interpreted as milliseconds or vice versa.', fix: 'Use the explicit Seconds / Milliseconds toggle to match your source system.' },
    ],
    tips: [
      'JavaScript Date.now() returns milliseconds (13 digits), whereas Unix systems, JWT exp claims, and Python time.time() typically use seconds (10 digits).',
    ],
    faqs: [
      { question: 'How does Auto-Detect tell seconds from milliseconds?', answer: 'Values with an absolute magnitude of 100,000,000,000 (1e11) or larger are treated as milliseconds; smaller values are treated as seconds. You can override this manually anytime.' },
    ],
    relatedToolSlugs: ['uuid-generator', 'json-formatter', 'color-code-converter', 'hash-generator'],
    relatedArticleSlugs: ['what-are-developer-tools-complete-beginners-guide'],
    seoTitle: 'Unix Timestamp Converter — Seconds, Milliseconds & Timezones | RajTechBox.online',
    metaDescription: 'Convert Unix epoch timestamps between seconds, milliseconds, ISO 8601, UTC, and global timezones instantly in your browser.',
  },
  {
    id: 'hash-generator',
    name: 'Hash Generator',
    slug: 'hash-generator',
    primaryCategory: 'security-and-hash-tools',
    categories: ['security-and-hash-tools', 'developer-tools', 'encoding-and-decoding'],
    shortDescription: 'Generate SHA-256, SHA-512, SHA-384, and SHA-1 hashes locally using the browser Web Crypto API.',
    description:
      'Compute cryptographic message digests directly on your device using native SubtleCrypto (Web Crypto API). Generate SHA-256, SHA-512, SHA-384, and SHA-1 digests simultaneously and compare checksums safely.',
    iconName: 'ShieldCheck',
    featured: false,
    popular: true,
    recentlyAdded: true,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['hash generator', 'sha-256', 'sha-512', 'sha-384', 'sha-1', 'web crypto', 'checksum'],
    howToUse:
      'Type or paste any text into the input panel to compute SHA-256, SHA-512, SHA-384, and SHA-1 hashes immediately via Web Crypto API. Optionally paste an expected hash in the Verify box to check for an exact match.',
    steps: [
      'Enter the text or payload you want to hash.',
      'Choose lowercase or UPPERCASE hexadecimal output.',
      'Click Generate Hashes (or let it compute automatically via Web Crypto API).',
      'Copy any digest or paste a reference checksum in the Compare field to verify integrity.',
    ],
    inputFields: [
      { field: 'Input Text', purpose: 'UTF-8 string to digest.', acceptedFormat: 'Any UTF-8 text' },
      { field: 'Verify Checksum (Optional)', purpose: 'Compare an expected hash against computed digests.', acceptedFormat: 'Hexadecimal hash string' },
    ],
    exampleInput: 'RajTechBox.online',
    exampleOutput: 'SHA-256: Computed live via Web Crypto SubtleCrypto in your browser',
    features: [
      'Genuine hardware-accelerated browser Web Crypto API (crypto.subtle.digest)',
      'Computes SHA-256, SHA-384, SHA-512, and legacy SHA-1 in one click',
      'Built-in checksum verification comparison',
      'Lowercase and uppercase hexadecimal output toggle',
    ],
    commonErrors: [
      { error: 'Hashes do not match expected file checksum', cause: 'Extra trailing newline or space in the input text changes the hash completely.', fix: 'Check for trailing line breaks or whitespace before hashing.' },
    ],
    tips: [
      'Prefer SHA-256 or SHA-512 for modern integrity verification; SHA-1 is provided only for legacy compatibility.',
    ],
    faqs: [
      { question: 'Is hashing reversible?', answer: 'No. Cryptographic hash functions like SHA-256 and SHA-512 are one-way digests and cannot be decrypted back into the original text.' },
      { question: 'Why is Web Crypto API used?', answer: 'The native browser Web Crypto API computes standards-compliant SHA digests locally without sending sensitive text to any server.' },
    ],
    relatedToolSlugs: ['uuid-generator', 'base64-encoder', 'base64-decoder', 'url-encoder'],
    relatedArticleSlugs: ['what-are-developer-tools-complete-beginners-guide'],
    seoTitle: 'SHA-256 & SHA-512 Hash Generator Online — Web Crypto | RajTechBox.online',
    metaDescription: 'Generate SHA-256, SHA-512, SHA-384, and SHA-1 hashes locally using the browser Web Crypto API with built-in checksum verification.',
  },
  {
    id: 'color-code-converter',
    name: 'Color Code Converter',
    slug: 'color-code-converter',
    primaryCategory: 'color-and-design-tools',
    categories: ['color-and-design-tools', 'web-development-utilities', 'css-tools', 'number-and-conversion-tools'],
    shortDescription: 'Convert and validate HEX, RGB, and HSL color codes with live preview and WCAG contrast check.',
    description:
      'Translate colors seamlessly between HEX (#RRGGBB / #RGB), RGB (rgb(r, g, b)), and HSL (hsl(h, s%, l%)). Includes strict format validation, an interactive color picker, copyable CSS values, and live WCAG 2.1 contrast ratios.',
    iconName: 'Palette',
    featured: false,
    popular: true,
    recentlyAdded: true,
    published: true,
    lastMod: '2026-12-12',
    keywords: ['color converter', 'hex to rgb', 'rgb to hsl', 'hex to hsl', 'wcag contrast', 'css color'],
    howToUse:
      'Enter any valid HEX, RGB, or HSL color code (or pick a color using the swatch picker). All formats convert automatically with live WCAG contrast scores against white and dark navy text.',
    steps: [
      'Enter a color in HEX (e.g., #2563EB), RGB (e.g., rgb(37, 99, 235)), or HSL (e.g., hsl(221, 83%, 53%)).',
      'Alternatively, click the native color swatch to explore colors visually.',
      'Review the validated HEX, RGB, and HSL outputs and WCAG contrast ratios.',
      'Click Copy beside any format to paste directly into your CSS.',
    ],
    inputFields: [
      { field: 'Color Code Input', purpose: 'Any supported HEX, RGB, or HSL color value.', acceptedFormat: '#RGB, #RRGGBB, rgb(r,g,b), or hsl(h,s%,l%)' },
      { field: 'Color Picker', purpose: 'Visual selector synced with all text values.', acceptedFormat: 'Native browser color input' },
    ],
    exampleInput: '#2563EB',
    exampleOutput: 'HEX: #2563EB · RGB: rgb(37, 99, 235) · HSL: hsl(221, 83%, 53%)',
    features: [
      'Strict validation for #RGB, #RRGGBB, RGB (0–255), and HSL (0–360°, 0–100%)',
      'Instant bidirectional conversion across HEX, RGB, and HSL',
      'Live WCAG 2.1 contrast ratio calculation against white and dark text',
      'Quick palette swatches for RajTechBox technology tones',
    ],
    commonErrors: [
      { error: 'RGB channel out of range', cause: 'Red, green, or blue channels must be integers from 0 to 255.', fix: 'Keep each RGB component between 0 and 255.' },
      { error: 'Invalid HEX length', cause: 'Standard HEX color codes must have 3 or 6 hexadecimal digits.', fix: 'Use #RGB (e.g., #06b) or #RRGGBB (e.g., #06B6D4).' },
    ],
    tips: [
      'Aim for a WCAG contrast ratio of at least 4.5:1 for body text and 3.0:1 for large headings.',
    ],
    faqs: [
      { question: 'Does it support 3-digit shorthand HEX colors like #06f?', answer: 'Yes. Shorthand 3-digit HEX codes are automatically expanded and converted to full 6-digit HEX, RGB, and HSL.' },
    ],
    relatedToolSlugs: ['css-formatter', 'css-minifier', 'html-formatter', 'timestamp-converter'],
    relatedArticleSlugs: ['how-to-use-online-html-css-and-javascript-tools'],
    seoTitle: 'Color Code Converter — HEX, RGB & HSL with WCAG Contrast | RajTechBox.online',
    metaDescription: 'Convert and validate HEX, RGB, and HSL color codes online with live color preview and WCAG contrast ratio calculations.',
  },
];
