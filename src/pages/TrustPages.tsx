import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, Send, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { getPublishedTools, SITE_CONFIG } from '../data';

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
      <div className="mx-auto w-full max-w-4xl px-3 py-7 sm:px-6 sm:py-10 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: title }]} />
        <div className="rtb-card w-full max-w-full min-w-0 rounded-3xl p-6 sm:p-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#24183B] sm:text-4xl dark:text-white">
            {title}
          </h1>
          <p className="mt-2 text-xs font-semibold text-[#7652C8] dark:text-[#B99AF7]">
            Owner / Founder: {SITE_CONFIG.founder} · Parent Brand: {SITE_CONFIG.parentBrand} · Last
            updated: {SITE_CONFIG.lastUpdated}
          </p>
          <div className="mt-7 min-w-0 space-y-6 text-sm leading-relaxed text-[#24183B]/80 sm:text-base dark:text-[#F1E9FF]/80">
            {children}
          </div>
        </div>
      </div>
    </>
  );
}

export function AboutPage() {
  const totalTools = getPublishedTools().length;
  return (
    <TrustPageShell
      title="About Us"
      seoTitle={`About ${SITE_CONFIG.name} — ${SITE_CONFIG.parentBrand}`}
      description="Learn about RajTechBox.online, founded by Raj Singh Sengar under the RajToolBox Network to deliver fast, privacy-first browser technology tools."
      path="/about"
    >
      <p>
        <strong>{SITE_CONFIG.name}</strong> is a dedicated, tools-only technology platform built
        under the <strong>{SITE_CONFIG.parentBrand}</strong>. Our mission is captured in our
        tagline: <em>{SITE_CONFIG.tagline}</em>
      </p>
      <section className="space-y-2">
        <h2 className="text-xl font-extrabold text-[#24183B] dark:text-white">What We Build</h2>
        <p>
          We provide <strong>{totalTools} practical, browser-friendly technology tools</strong>{' '}
          spanning phone &amp; laptop utilities, calculators, unit converters, storage &amp; file
          size estimators, network &amp; subnet tools, battery &amp; power estimators, QR and
          password generators, and developer code utilities. Every tool computes genuine results
          directly inside your browser using transparent standard formulas.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-extrabold text-[#24183B] dark:text-white">
          Privacy-First Architecture
        </h2>
        <p>
          All interactive tools on {SITE_CONFIG.name} process inputs locally inside your web
          browser. We avoid unnecessary server uploads so you can work faster and keep your data
          private.
        </p>
      </section>
      <section className="rounded-2xl border border-[#7652C8]/15 bg-[#FAF7FF] p-5 dark:border-[#B99AF7]/20 dark:bg-[#160E26]">
        <h2 className="text-base font-extrabold text-[#24183B] dark:text-white">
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
              className="font-bold text-[#7652C8] hover:underline dark:text-[#F5D6A6]"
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
      seoTitle={`Contact Us — ${SITE_CONFIG.name} | ${SITE_CONFIG.parentBrand}`}
      description="Contact Raj Singh Sengar and the RajTechBox.online team for tool suggestions, bug reports, or technical questions."
      path="/contact"
    >
      <p>
        Have a suggestion for a new calculator, converter, or device utility, spotted a bug, or want
        to reach out regarding {SITE_CONFIG.name}? Use the direct email address or message composer
        below.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0 rounded-2xl border border-[#7652C8]/15 bg-[#FAF7FF] p-5 dark:border-[#B99AF7]/20 dark:bg-[#160E26]">
          <div className="flex items-center gap-2 text-sm font-extrabold text-[#24183B] dark:text-white">
            <Mail className="h-4 w-4 shrink-0 text-[#7652C8] dark:text-[#B99AF7]" />
            Direct Email
          </div>
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="mt-2 block break-all font-mono text-sm font-bold text-[#A65A2E] hover:underline dark:text-[#F5D6A6]"
          >
            {SITE_CONFIG.contactEmail}
          </a>
        </div>

        <div className="min-w-0 rounded-2xl border border-[#7652C8]/15 bg-[#FAF7FF] p-5 dark:border-[#B99AF7]/20 dark:bg-[#160E26]">
          <div className="flex items-center gap-2 text-sm font-extrabold text-[#24183B] dark:text-white">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#A65A2E] dark:text-[#F5D6A6]" />
            Platform Ownership
          </div>
          <p className="mt-2 text-sm">
            Founder: <strong>{SITE_CONFIG.founder}</strong>
            <br />
            Brand: {SITE_CONFIG.parentBrand}
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 border-t border-[#7652C8]/15 pt-6 dark:border-[#B99AF7]/15"
      >
        <h2 className="text-lg font-extrabold text-[#24183B] dark:text-white">Prepare a Message</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-bold text-[#713A24] dark:text-[#F5D6A6]">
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
              className="mt-1.5 w-full rounded-2xl border border-[#7652C8]/25 bg-[#FAF7FF] px-3.5 py-2.5 text-sm text-[#24183B] focus:border-[#7652C8] focus:bg-white focus:outline-none dark:border-[#B99AF7]/25 dark:bg-[#160E26] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-xs font-bold text-[#713A24] dark:text-[#F5D6A6]">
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
              className="mt-1.5 w-full rounded-2xl border border-[#7652C8]/25 bg-[#FAF7FF] px-3.5 py-2.5 text-sm text-[#24183B] focus:border-[#7652C8] focus:bg-white focus:outline-none dark:border-[#B99AF7]/25 dark:bg-[#160E26] dark:text-white"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-xs font-bold text-[#713A24] dark:text-[#F5D6A6]">
            Topic
          </label>
          <select
            id="contact-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="mt-1.5 w-full rounded-2xl border border-[#7652C8]/25 bg-white px-3.5 py-2.5 text-sm text-[#24183B] focus:border-[#7652C8] focus:outline-none dark:border-[#B99AF7]/25 dark:bg-[#160E26] dark:text-white"
          >
            <option>Tool Suggestion or Feedback</option>
            <option>Bug Report</option>
            <option>Regional Currency / Unit Request</option>
            <option>General Inquiry</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-xs font-bold text-[#713A24] dark:text-[#F5D6A6]">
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
            className="mt-1.5 w-full rounded-2xl border border-[#7652C8]/25 bg-[#FAF7FF] p-3.5 text-sm text-[#24183B] focus:border-[#7652C8] focus:bg-white focus:outline-none dark:border-[#B99AF7]/25 dark:bg-[#160E26] dark:text-white"
          />
        </div>

        <button
          type="submit"
          className="rtb-bronze-btn inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-extrabold text-white"
        >
          <Send className="h-4 w-4" />
          Generate Email Draft
        </button>

        {submitted && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200">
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
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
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
  const totalTools = getPublishedTools().length;
  return (
    <TrustPageShell
      title="Privacy Policy"
      seoTitle={`Privacy Policy | ${SITE_CONFIG.name}`}
      description="Read how RajTechBox.online protects user privacy with client-side browser tool processing and minimal local storage preferences."
      path="/privacy-policy"
    >
      <p>
        Your privacy is foundational to <strong>{SITE_CONFIG.name}</strong> (operated by{' '}
        {SITE_CONFIG.founder} under {SITE_CONFIG.parentBrand}). This Privacy Policy explains how
        data is handled when you visit and use our browser-based tools.
      </p>
      <section className="space-y-2">
        <h2 className="text-xl font-extrabold text-[#24183B] dark:text-white">
          1. Local Client-Side Processing
        </h2>
        <p>
          All {totalTools} utilities on {SITE_CONFIG.name}—including device calculators, converters,
          storage and battery estimators, QR and password generators, subnet calculators, and code
          formatters—run locally in your browser. Inputs entered into these tools are not uploaded
          to external processing servers by our application code.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-extrabold text-[#24183B] dark:text-white">
          2. Local Browser Storage
        </h2>
        <p>
          We use your browser&apos;s <code className="font-mono text-xs">localStorage</code> solely
          for optional preferences: Light/Dark theme selection, saved/favourite tools, recent search
          terms, and your optional remembered country preference. You can clear this data anytime in
          your browser settings.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-extrabold text-[#24183B] dark:text-white">
          3. Third-Party Advertising
        </h2>
        <p>
          Free tools are supported by third-party advertising networks whose scripts may use
          standard browser mechanisms according to their own privacy policies.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-extrabold text-[#24183B] dark:text-white">
          4. Contact &amp; Inquiries
        </h2>
        <p>
          If you voluntarily contact us via{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="font-bold text-[#7652C8] hover:underline dark:text-[#F5D6A6]"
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
      seoTitle={`Terms and Conditions | ${SITE_CONFIG.name}`}
      description="Terms and Conditions governing use of free online technology tools on RajTechBox.online."
      path="/terms-and-conditions"
    >
      <p>
        By accessing or using <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.url}/), operated by{' '}
        {SITE_CONFIG.founder} as part of {SITE_CONFIG.parentBrand}, you agree to these Terms and
        Conditions.
      </p>
      <section className="space-y-2">
        <h2 className="text-xl font-extrabold text-[#24183B] dark:text-white">1. Permitted Use</h2>
        <p>
          Our browser-based tools are provided free of charge for personal, educational, and
          commercial use. You agree not to misuse the website, attempt denial-of-service disruption,
          or misrepresent {SITE_CONFIG.name} branding.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-extrabold text-[#24183B] dark:text-white">
          2. Accuracy &amp; Verification
        </h2>
        <p>
          While we build every calculator, converter, and utility using transparent standard
          formulas, real-world device behavior, utility bills, network overhead, and battery aging
          can vary. Always verify critical calculations independently.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-extrabold text-[#24183B] dark:text-white">
          3. Intellectual Property
        </h2>
        <p>
          The website design, documentation, and branding belong to {SITE_CONFIG.founder} /{' '}
          {SITE_CONFIG.parentBrand}. Code, data, and text you enter into our tools always remain
          100% yours.
        </p>
      </section>
    </TrustPageShell>
  );
}

export function DisclaimerPage() {
  return (
    <TrustPageShell
      title="Disclaimer"
      seoTitle={`Disclaimer | ${SITE_CONFIG.name}`}
      description="General and technical disclaimer for using online technology tools and estimators on RajTechBox.online."
      path="/disclaimer"
    >
      <p>
        All tools, calculators, converters, and estimators provided on{' '}
        <strong>{SITE_CONFIG.name}</strong> (part of {SITE_CONFIG.parentBrand}, founded by{' '}
        {SITE_CONFIG.founder}) are offered strictly on an &ldquo;as-is&rdquo; and
        &ldquo;as-available&rdquo; basis for general technical convenience.
      </p>
      <section className="space-y-2">
        <h2 className="text-xl font-extrabold text-[#24183B] dark:text-white">
          Estimates &amp; Offline Tools
        </h2>
        <p>
          Battery backup, charging time, electricity bill, PSU wattage, and download time tools
          produce mathematical estimates based on user-supplied values. Real-world conditions may
          differ. Encoding tools such as Base64 and URL encoding are reversible formats—not
          encryption—and offline IP tools inspect IP syntax/RFC ranges without live GeoIP lookups.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-extrabold text-[#24183B] dark:text-white">External Links</h2>
        <p>
          External links (such as parent network sites under {SITE_CONFIG.parentBrand}) are provided
          for convenience. Please review the policies of each destination site.
        </p>
      </section>
      <p className="pt-2 text-sm">
        Questions? Visit our{' '}
        <Link
          to="/contact"
          className="font-bold text-[#7652C8] hover:underline dark:text-[#F5D6A6]"
        >
          Contact Us
        </Link>{' '}
        page.
      </p>
    </TrustPageShell>
  );
}
