import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, Send, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../data/siteConfig';

function TrustPageShell({
  title,
  seoTitle,
  description,
  path,
  children,
}: {
  title: string;
  seoTitle: string;
  description: string;
  path: string;
  children: React.ReactNode;
}) {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
      { '@type': 'ListItem', position: 2, name: title, item: `${SITE_CONFIG.url}${path}` },
    ],
  };

  return (
    <>
      <SeoHead
        title={seoTitle}
        description={description}
        path={path}
        structuredData={breadcrumbSchema}
      />
      <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: title }]} />
        <div className="w-full max-w-full min-w-0 rounded-2xl border border-slate-200/85 bg-white p-5 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-[#0D1E38]">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#172554] sm:text-4xl dark:text-white">
            {title}
          </h1>
          <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            Owner / Founder: {SITE_CONFIG.founder} · Parent Brand: {SITE_CONFIG.parentBrand} · Last
            updated: {SITE_CONFIG.lastUpdated}
          </p>
          <div className="mt-7 min-w-0 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
            {children}
          </div>
        </div>
      </div>
    </>
  );
}

export function AboutPage() {
  return (
    <TrustPageShell
      title="About Us"
      seoTitle="About RajTechBox.online — RajToolBox Network"
      description="Learn about RajTechBox.online, founded by Raj Singh Sengar under the RajToolBox Network to deliver fast, privacy-first browser developer utilities."
      path="/about"
    >
      <p>
        <strong>{SITE_CONFIG.name}</strong> is a dedicated technology and developer utilities
        platform built under the <strong>{SITE_CONFIG.parentBrand}</strong>. Our mission is captured
        in our tagline: <em>{SITE_CONFIG.tagline}</em>
      </p>
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-[#172554] dark:text-white">What We Build</h2>
        <p>
          We create practical, browser-friendly tools for developers, programmers, students, IT
          professionals, web creators, and everyday internet users. From JSON formatting and strict
          validation to HTML/CSS/JavaScript beautification, code minification, UTF-8 Base64 encoding,
          URL utilities, regular expression debugging, timezone timestamp conversion, Web Crypto
          hashing, and WCAG color conversion, every tool is engineered to deliver real, accurate
          results immediately.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-[#172554] dark:text-white">
          Privacy-First Architecture
        </h2>
        <p>
          All interactive tools on {SITE_CONFIG.name} process code, JSON payloads, text strings, and
          checksums locally inside your web browser. We avoid unnecessary server uploads so you can
          work faster and keep your workflow private.
        </p>
      </section>
      <section className="rounded-xl border border-slate-200 bg-[#F4F8FF] p-5 dark:border-slate-800 dark:bg-[#071426]">
        <h2 className="text-base font-bold text-[#172554] dark:text-white">
          Ownership &amp; Network Identity
        </h2>
        <ul className="mt-3 space-y-1.5 text-sm">
          <li>
            <strong>Website:</strong> {SITE_CONFIG.name} ({SITE_CONFIG.url}/)
          </li>
          <li>
            <strong>Owner / Founder:</strong> {SITE_CONFIG.founder}
          </li>
          <li>
            <strong>Parent Brand:</strong> {SITE_CONFIG.parentBrand}
          </li>
          <li>
            <strong>Contact Email:</strong>{' '}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="font-semibold text-[#2563EB] hover:underline dark:text-[#06B6D4]"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          </li>
        </ul>
      </section>
    </TrustPageShell>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Tool Suggestion or Feedback');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `[RajTechBox.online] ${subject}`,
  )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

  return (
    <TrustPageShell
      title="Contact Us"
      seoTitle="Contact Us — RajTechBox.online | RajToolBox Network"
      description="Contact Raj Singh Sengar and the RajTechBox.online team for tool suggestions, bug reports, or technical questions."
      path="/contact"
    >
      <p>
        Have a suggestion for a new developer utility, spotted an edge case in a formatter or
        minifier, or want to reach out regarding {SITE_CONFIG.name}? Use the direct email address or
        message composer below.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-slate-200 bg-[#F4F8FF] p-5 dark:border-slate-800 dark:bg-[#071426]">
          <div className="flex items-center gap-2 text-sm font-bold text-[#172554] dark:text-white">
            <Mail className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#06B6D4]" />
            Direct Email
          </div>
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="mt-2 block break-all font-mono text-sm font-semibold text-[#2563EB] hover:underline dark:text-[#06B6D4]"
          >
            {SITE_CONFIG.contactEmail}
          </a>
        </div>

        <div className="min-w-0 rounded-xl border border-slate-200 bg-[#F4F8FF] p-5 dark:border-slate-800 dark:bg-[#071426]">
          <div className="flex items-center gap-2 text-sm font-bold text-[#172554] dark:text-white">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#06B6D4]" />
            Platform Ownership
          </div>
          <p className="mt-2 text-sm">
            Founder: <strong>{SITE_CONFIG.founder}</strong>
            <br />
            Brand: {SITE_CONFIG.parentBrand}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <h2 className="text-lg font-bold text-[#172554] dark:text-white">Prepare a Message</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSubmitted(false);
              }}
              placeholder="Your name"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#172554] focus:border-[#2563EB] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#071426] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubmitted(false);
              }}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#172554] focus:border-[#2563EB] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#071426] dark:text-white"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
            Topic
          </label>
          <select
            id="contact-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#172554] focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#071426] dark:text-white"
          >
            <option>Tool Suggestion or Feedback</option>
            <option>Bug Report</option>
            <option>Content / Article Inquiry</option>
            <option>General Inquiry</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
            Message
          </label>
          <textarea
            id="contact-message"
            required
            rows={5}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setSubmitted(false);
            }}
            placeholder="Share details about your question, bug report, or tool request..."
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FBFF] p-3.5 text-sm text-[#172554] focus:border-[#2563EB] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#071426] dark:text-white"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <Send className="h-4 w-4" />
          Generate Email Draft
        </button>

        {submitted && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200">
            <div className="flex items-center gap-2 font-bold">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Message ready to send
            </div>
            <p className="mt-1 text-xs">
              Because {SITE_CONFIG.name} runs as a privacy-first static web platform, click below to
              open your email client pre-filled with your message to{' '}
              <strong>{SITE_CONFIG.contactEmail}</strong>.
            </p>
            <a
              href={mailtoHref}
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <Mail className="h-3.5 w-3.5" />
              Open in Email Client
            </a>
          </div>
        )}
      </form>
    </TrustPageShell>
  );
}

export function PrivacyPolicyPage() {
  return (
    <TrustPageShell
      title="Privacy Policy"
      seoTitle="Privacy Policy | RajTechBox.online"
      description="Read how RajTechBox.online protects user privacy with client-side browser tool processing and minimal local storage preferences."
      path="/privacy-policy"
    >
      <p>
        Your privacy is foundational to <strong>{SITE_CONFIG.name}</strong> (operated by{' '}
        {SITE_CONFIG.founder} under {SITE_CONFIG.parentBrand}). This Privacy Policy explains how
        data is handled when you visit and use our browser-based tools.
      </p>
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-[#172554] dark:text-white">
          1. Local Client-Side Processing
        </h2>
        <p>
          All 18 initial utilities on {SITE_CONFIG.name}—including JSON, HTML, CSS, and JavaScript
          formatters and minifiers, Base64/URL encoders and decoders, UUID generator, Regex tester,
          Timestamp converter, Web Crypto Hash generator, and Color converter—run locally in your
          browser. Inputs pasted into these tools are not transmitted to external processing servers
          by our application code.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-[#172554] dark:text-white">
          2. Local Browser Storage
        </h2>
        <p>
          We use your browser&apos;s <code className="font-mono text-xs">localStorage</code> solely
          to remember your optional UI preferences: Light/Dark theme selection and any tools you
          choose to bookmark. You can clear this data at any time through your browser settings.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-[#172554] dark:text-white">
          3. Contact &amp; Inquiries
        </h2>
        <p>
          If you voluntarily contact us via{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="font-semibold text-[#2563EB] hover:underline dark:text-[#06B6D4]"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          , we use your email address solely to respond to your inquiry.
        </p>
      </section>
    </TrustPageShell>
  );
}

export function TermsPage() {
  return (
    <TrustPageShell
      title="Terms and Conditions"
      seoTitle="Terms and Conditions | RajTechBox.online"
      description="Terms and Conditions governing use of free online developer tools and content on RajTechBox.online."
      path="/terms-and-conditions"
    >
      <p>
        By accessing or using <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.url}/), operated by{' '}
        {SITE_CONFIG.founder} as part of {SITE_CONFIG.parentBrand}, you agree to these Terms and
        Conditions.
      </p>
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-[#172554] dark:text-white">1. Permitted Use</h2>
        <p>
          Our browser-based tools are provided free of charge for personal, educational, and
          commercial software development tasks. You agree not to misuse the website, attempt
          automated denial-of-service disruption, or misrepresent {SITE_CONFIG.name} branding.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-[#172554] dark:text-white">
          2. Accuracy &amp; Verification
        </h2>
        <p>
          While we engineer our formatters, minifiers, encoders, and converters using reliable
          standard browser APIs and parsing libraries, you remain responsible for testing and
          verifying output before deploying code or data to production systems.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-[#172554] dark:text-white">
          3. Intellectual Property
        </h2>
        <p>
          The website design, original documentation, and branding belong to {SITE_CONFIG.founder} /{' '}
          {SITE_CONFIG.parentBrand}. Code and text you paste into our tools always remain 100% yours.
        </p>
      </section>
    </TrustPageShell>
  );
}

export function DisclaimerPage() {
  return (
    <TrustPageShell
      title="Disclaimer"
      seoTitle="Disclaimer | RajTechBox.online"
      description="General and technical disclaimer for using online utilities and educational resources on RajTechBox.online."
      path="/disclaimer"
    >
      <p>
        All tools, outputs, and educational guides provided on <strong>{SITE_CONFIG.name}</strong>{' '}
        (part of {SITE_CONFIG.parentBrand}, founded by {SITE_CONFIG.founder}) are offered strictly
        on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis for general technical and
        educational convenience.
      </p>
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-[#172554] dark:text-white">
          No Warranty on Production Output
        </h2>
        <p>
          Developers should always review minified code, formatted markup, regular expressions,
          timestamps, and cryptographic hashes in their own staging environments before production
          use. Encoding tools such as Base64 and URL encoding are reversible data representations
          and must not be treated as encryption.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-[#172554] dark:text-white">External Links</h2>
        <p>
          Any external links (such as verified parent network sites under {SITE_CONFIG.parentBrand})
          are provided for convenience. Please review the policies of each destination site.
        </p>
      </section>
      <p className="pt-2 text-sm">
        Questions? Visit our{' '}
        <Link to="/contact" className="font-semibold text-[#2563EB] hover:underline dark:text-[#06B6D4]">
          Contact Us
        </Link>{' '}
        page.
      </p>
    </TrustPageShell>
  );
}
