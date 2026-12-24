import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NetworkGrid } from '../components/NetworkGrid';
import { SeoHead } from '../components/SeoHead';
import { getAllGuides, getCategoriesWithCounts, getPublishedTools, SITE_CONFIG } from '../data';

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
            Founder: {SITE_CONFIG.founder} · Parent Network: {SITE_CONFIG.parentBrand} · Last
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
  const totalCategories = getCategoriesWithCounts().length;
  const totalGuides = getAllGuides().length;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: `About ${SITE_CONFIG.name} — ${SITE_CONFIG.parentBrand}`,
      url: `${SITE_CONFIG.url}/about/`,
      description:
        'Learn about RajTechBox, part of RajToolBox Network, offering free browser-based technology tools and educational guides.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_CONFIG.url}/about/` },
      ],
    },
  ];

  return (
    <>
      <SeoHead
        title={`About ${SITE_CONFIG.name} — ${SITE_CONFIG.parentBrand}`}
        description={`Learn about ${SITE_CONFIG.name}, part of ${SITE_CONFIG.parentBrand} (rajtoolbox.com), providing ${totalTools} browser-based technology tools and ${totalGuides} educational guides.`}
        path="/about/"
        structuredData={structuredData}
      />

      <div className="mx-auto w-full max-w-7xl space-y-12 px-3 py-7 sm:px-6 sm:py-10 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
          <div className="rtb-card w-full max-w-full min-w-0 rounded-3xl p-6 sm:p-10">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#24183B] sm:text-4xl dark:text-white">
              About <span className="rtb-bronze-text">{SITE_CONFIG.name}</span>
            </h1>
            <p className="mt-2 text-xs font-semibold text-[#7652C8] dark:text-[#B99AF7]">
              Part of {SITE_CONFIG.parentBrand} · Founded by {SITE_CONFIG.founder} (
              {SITE_CONFIG.founderQualification})
            </p>

            <div className="mt-7 space-y-6 text-sm leading-relaxed text-[#24183B]/85 sm:text-base dark:text-[#F1E9FF]/85">
              <p>
                <strong>{SITE_CONFIG.name}</strong> is part of the{' '}
                <a
                  href={SITE_CONFIG.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#7652C8] hover:underline dark:text-[#F5D6A6]"
                >
                  {SITE_CONFIG.parentBrand}
                </a>{' '}
                and provides practical technology-related tools, browser utilities, and educational
                guides for students, developers, creators, and everyday digital users.
              </p>

              <section className="space-y-2">
                <h2 className="text-xl font-extrabold text-[#24183B] dark:text-white">
                  What Is Actually Available Here
                </h2>
                <p>
                  RajTechBox currently hosts{' '}
                  <strong>
                    {totalTools} working browser-based tools across {totalCategories} categories
                  </strong>
                  —covering phone and laptop utilities, calculators, unit converters, storage and
                  file size estimators, network and IP/subnet utilities, battery and power
                  calculators, QR and password generators, and code formatters/minifiers—alongside{' '}
                  <strong>{totalGuides} original technology guides</strong> explaining hardware,
                  operating systems, networking, security, and web development fundamentals.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-extrabold text-[#24183B] dark:text-white">
                  Browser-First Privacy
                </h2>
                <p>
                  Every calculator, converter, generator, and formatter executes locally in your web
                  browser without requiring an account or uploading your input text to a processing
                  server.
                </p>
              </section>

              <section className="rounded-2xl border border-[#7652C8]/15 bg-[#FAF7FF] p-5 dark:border-[#B99AF7]/20 dark:bg-[#160E26]">
                <h2 className="text-base font-extrabold text-[#24183B] dark:text-white">
                  Platform Details &amp; Links
                </h2>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>
                    <strong>Website:</strong>{' '}
                    <a href={`${SITE_CONFIG.url}/`} className="font-semibold text-[#7652C8] hover:underline dark:text-[#B99AF7]">
                      {SITE_CONFIG.url}/
                    </a>
                  </li>
                  <li>
                    <strong>Parent Network:</strong>{' '}
                    <a
                      href={SITE_CONFIG.parentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#A65A2E] hover:underline dark:text-[#F5D6A6]"
                    >
                      <span>{SITE_CONFIG.parentUrl}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </li>
                  <li>
                    <strong>Founder:</strong>{' '}
                    <Link to="/about-founder/" className="font-bold text-[#7652C8] hover:underline dark:text-[#B99AF7]">
                      {SITE_CONFIG.founder} ({SITE_CONFIG.founderQualification})
                    </Link>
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

                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    to="/about-founder/"
                    className="rtb-bronze-btn inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-extrabold text-white"
                  >
                    <span>Meet the Founder</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/guides/"
                    className="rtb-pill-shortcut inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-extrabold text-[#713A24] dark:text-[#F5D6A6]"
                  >
                    <span>Browse {totalGuides} Guides</span>
                  </Link>
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Explore the RajToolBox Network — All 26 Websites */}
        <NetworkGrid id="network" />
      </div>
    </>
  );
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setPrepared(false);

    if (fullName.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('Please enter a valid email address (for example, name@example.com).');
      return;
    }
    if (subject.trim().length < 3) {
      setError('Please enter a brief subject for your message.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please enter a message of at least 10 characters.');
      return;
    }

    setPrepared(true);
  };

  const composedSubject = `[RajTechBox] ${subject.trim()}`;
  const composedBody = `Full Name: ${fullName.trim()}\nEmail: ${email.trim()}\nSubject: ${subject.trim()}\n\n${message.trim()}`;
  const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    composedSubject,
  )}&body=${encodeURIComponent(composedBody)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${SITE_CONFIG.contactEmail}\nSubject: ${composedSubject}\n\n${composedBody}`,
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setError('Clipboard copy is blocked by your browser. Please use the email button or copy manually.');
    }
  };

  return (
    <TrustPageShell
      title="Contact Us"
      seoTitle={`Contact Us — ${SITE_CONFIG.name} | ${SITE_CONFIG.parentBrand}`}
      description={`Contact ${SITE_CONFIG.founder} and ${SITE_CONFIG.name} at ${SITE_CONFIG.contactEmail} for tool suggestions, bug reports, or questions.`}
      path="/contact/"
    >
      <p>
        Have feedback, spotted an issue in a tool or guide, or want to get in touch with{' '}
        <strong>{SITE_CONFIG.name}</strong>? Reach us directly by email or compose a validated
        message below.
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
            Founder &amp; Network
          </div>
          <p className="mt-2 text-sm">
            Founder:{' '}
            <Link to="/about-founder/" className="font-bold text-[#7652C8] hover:underline dark:text-[#B99AF7]">
              {SITE_CONFIG.founder}
            </Link>
            <br />
            Network: {SITE_CONFIG.parentBrand}
          </p>
        </div>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="space-y-4 border-t border-[#7652C8]/15 pt-6 dark:border-[#B99AF7]/15"
      >
        <h2 className="text-lg font-extrabold text-[#24183B] dark:text-white">Send a Message</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-bold text-[#713A24] dark:text-[#F5D6A6]">
              Full Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                setError(null);
                setPrepared(false);
              }}
              placeholder="Enter your full name"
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
                setError(null);
                setPrepared(false);
              }}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-2xl border border-[#7652C8]/25 bg-[#FAF7FF] px-3.5 py-2.5 text-sm text-[#24183B] focus:border-[#7652C8] focus:bg-white focus:outline-none dark:border-[#B99AF7]/25 dark:bg-[#160E26] dark:text-white"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-xs font-bold text-[#713A24] dark:text-[#F5D6A6]">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              setError(null);
              setPrepared(false);
            }}
            placeholder="Tool suggestion, bug report, or general question"
            className="mt-1.5 w-full rounded-2xl border border-[#7652C8]/25 bg-[#FAF7FF] px-3.5 py-2.5 text-sm text-[#24183B] focus:border-[#7652C8] focus:bg-white focus:outline-none dark:border-[#B99AF7]/25 dark:bg-[#160E26] dark:text-white"
          />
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
              setError(null);
              setPrepared(false);
            }}
            placeholder="Write your message here (at least 10 characters)..."
            className="mt-1.5 w-full rounded-2xl border border-[#7652C8]/25 bg-[#FAF7FF] p-3.5 text-sm text-[#24183B] focus:border-[#7652C8] focus:bg-white focus:outline-none dark:border-[#B99AF7]/25 dark:bg-[#160E26] dark:text-white"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800 sm:text-sm dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          className="rtb-bronze-btn inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-extrabold text-white"
        >
          <Send className="h-4 w-4" />
          Validate &amp; Prepare Email
        </button>

        {/* Honest notice: No server-side email API is configured, so we never claim the message was sent */}
        {prepared && (
          <div
            role="status"
            className="rounded-2xl border border-amber-300/70 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/35 dark:text-amber-100"
          >
            <div className="flex items-center gap-2 font-extrabold">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
              <span>Ready to send — not yet sent automatically</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed">
              This static website does not have a backend email server configured, so your message
              has <strong>not</strong> been transmitted automatically. Please click below to send it
              from your email app directly to <strong>{SITE_CONFIG.contactEmail}</strong>, or copy
              the composed message.
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <a
                href={mailtoHref}
                className="rtb-bronze-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                Open in Email App
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="rtb-pill-shortcut inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-[#713A24] dark:text-[#F5D6A6]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Message'}</span>
              </button>
            </div>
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
      description="Read how RajTechBox protects user privacy with client-side browser tool processing and minimal local storage preferences."
      path="/privacy-policy"
    >
      <p>
        Your privacy is foundational to <strong>{SITE_CONFIG.name}</strong> (founded by{' '}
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
          for optional preferences: Light/Dark theme selection, saved/favourite tools, and recent
          search terms. You can clear this data anytime in your browser settings.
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
      description="Terms and Conditions governing use of free online technology tools and guides on RajTechBox."
      path="/terms-and-conditions"
    >
      <p>
        By accessing or using <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.url}/), founded by{' '}
        {SITE_CONFIG.founder} as part of {SITE_CONFIG.parentBrand}, you agree to these Terms and
        Conditions.
      </p>
      <section className="space-y-2">
        <h2 className="text-xl font-extrabold text-[#24183B] dark:text-white">1. Permitted Use</h2>
        <p>
          Our browser-based tools and guides are provided free of charge for personal, educational,
          and commercial use. You agree not to misuse the website, attempt denial-of-service
          disruption, or misrepresent {SITE_CONFIG.name} branding.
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
          The website design, guides, and branding belong to {SITE_CONFIG.founder} /{' '}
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
      description="General and technical disclaimer for using online technology tools and educational guides on RajTechBox."
      path="/disclaimer"
    >
      <p>
        All tools, calculators, converters, estimators, and educational guides provided on{' '}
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
          to="/contact/"
          className="font-bold text-[#7652C8] hover:underline dark:text-[#F5D6A6]"
        >
          Contact Us
        </Link>{' '}
        page.
      </p>
    </TrustPageShell>
  );
}
