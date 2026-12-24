import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  Globe2,
  GraduationCap,
  Mail,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NetworkGrid } from '../components/NetworkGrid';
import { SeoHead } from '../components/SeoHead';
import { getAllGuides, getPublishedTools, SITE_CONFIG } from '../data';

const FOUNDER_INTERESTS = [
  'Website Development',
  'Web Technologies',
  'Digital Platform Development',
  'Technology Innovation',
];

export function AboutFounderPage() {
  const totalTools = getPublishedTools().length;
  const totalGuides = getAllGuides().length;
  const canonicalUrl = `${SITE_CONFIG.url}/about-founder/`;
  const founderPhotoAbsolute = `${SITE_CONFIG.url}${SITE_CONFIG.founderPhoto}`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: SITE_CONFIG.founder,
      jobTitle: SITE_CONFIG.founderRole,
      alumniOf: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: SITE_CONFIG.founderQualification,
      },
      description:
        'Raj Singh Sengar is the founder of RajToolBox Network, a growing collection of digital platforms focused on practical online tools, technology and useful digital resources.',
      image: founderPhotoAbsolute,
      url: canonicalUrl,
      email: `mailto:${SITE_CONFIG.contactEmail}`,
      knowsAbout: FOUNDER_INTERESTS,
      sameAs: [SITE_CONFIG.parentUrl, `${SITE_CONFIG.url}/`],
      worksFor: {
        '@type': 'Organization',
        name: SITE_CONFIG.parentBrand,
        url: SITE_CONFIG.parentUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: canonicalUrl,
      name: 'Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics',
      description:
        'Meet Raj Singh Sengar, Founder of RajToolBox Network. Learn about his background, interests in technology, website development and digital platforms.',
      mainEntity: {
        '@type': 'Person',
        name: SITE_CONFIG.founder,
        url: canonicalUrl,
        image: founderPhotoAbsolute,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.parentBrand,
      url: SITE_CONFIG.parentUrl,
      founder: {
        '@type': 'Person',
        name: SITE_CONFIG.founder,
      },
      sameAs: [SITE_CONFIG.parentUrl, `${SITE_CONFIG.url}/`],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_CONFIG.shortName,
      url: `${SITE_CONFIG.url}/`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_CONFIG.url}/about/` },
        { '@type': 'ListItem', position: 3, name: 'About Founder', item: canonicalUrl },
      ],
    },
  ];

  return (
    <>
      <SeoHead
        title="Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics"
        description="Meet Raj Singh Sengar, Founder of RajToolBox Network. Learn about his background, interests in technology, website development and digital platforms."
        path="/about-founder/"
        type="profile"
        image={SITE_CONFIG.founderPhoto}
        imageAlt="Raj Singh Sengar, Founder of RajToolBox Network"
        structuredData={structuredData}
      />

      <div className="mx-auto w-full max-w-7xl space-y-12 px-3 py-7 sm:px-6 sm:py-10 lg:px-8">
        <div>
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'About', to: '/about/' },
              { label: 'About Founder' },
            ]}
          />

          {/* Hero Founder Profile Card */}
          <article className="rtb-card overflow-hidden rounded-3xl p-6 sm:p-10">
            <div className="grid items-center gap-8 md:grid-cols-12">
              {/* Uploaded Founder Photograph — Exact Identity Preserved */}
              <div className="flex justify-center md:col-span-4">
                <div className="relative w-full max-w-[270px] overflow-hidden rounded-3xl border-4 border-[#F5D6A6]/75 bg-white shadow-[0_18px_40px_rgba(118,82,200,0.22)] dark:border-[#C88962]/55">
                  <img
                    src={SITE_CONFIG.founderPhoto}
                    alt={`${SITE_CONFIG.founder}, ${SITE_CONFIG.founderRole} (${SITE_CONFIG.founderQualification})`}
                    loading="eager"
                    decoding="async"
                    className="aspect-[4/5] h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Bio & Details */}
              <div className="min-w-0 space-y-5 text-center md:col-span-8 md:text-left">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3DF] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#713A24] dark:bg-[#3A2218] dark:text-[#F5D6A6]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{SITE_CONFIG.founderRole}</span>
                </div>

                <h1 className="text-3xl font-extrabold tracking-tight text-[#24183B] sm:text-5xl dark:text-white">
                  {SITE_CONFIG.founder}
                </h1>

                <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-bold text-[#7652C8] md:justify-start dark:text-[#B99AF7]">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7652C8]/20 bg-[#FAF7FF] px-3.5 py-1.5 dark:border-[#B99AF7]/25 dark:bg-[#160E26]">
                    <GraduationCap className="h-4 w-4 text-[#A65A2E] dark:text-[#F5D6A6]" />
                    <span>{SITE_CONFIG.founderQualification}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7652C8]/20 bg-[#FAF7FF] px-3.5 py-1.5 dark:border-[#B99AF7]/25 dark:bg-[#160E26]">
                    <Globe2 className="h-4 w-4 text-[#7652C8] dark:text-[#B99AF7]" />
                    <span>{SITE_CONFIG.parentBrand}</span>
                  </span>
                </div>

                <p className="max-w-2xl text-sm leading-relaxed text-[#24183B]/85 sm:text-base dark:text-[#F1E9FF]/85">
                  Raj Singh Sengar is the founder of RajToolBox Network, a growing collection of
                  digital platforms focused on practical online tools, technology and useful digital
                  resources.
                </p>

                <p className="max-w-2xl text-sm leading-relaxed text-[#24183B]/80 sm:text-base dark:text-[#F1E9FF]/80">
                  His interests include website development, web technologies, digital platform
                  development and technology innovation.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2 md:justify-start">
                  <a
                    href={SITE_CONFIG.parentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rtb-bronze-btn inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-extrabold text-white transition hover:scale-[1.02]"
                  >
                    <span>Visit RajToolBox Network</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <Link
                    to="/contact/"
                    className="rtb-pill-shortcut inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold text-[#713A24] dark:text-[#F5D6A6]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Contact</span>
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Areas of Interest & Platform Focus */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rtb-card rounded-3xl p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white">
              Areas of Interest
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#24183B]/75 dark:text-[#F1E9FF]/75">
              Core fields guiding the creation of RajTechBox and the wider RajToolBox Network.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {FOUNDER_INTERESTS.map((interest) => (
                <div
                  key={interest}
                  className="rounded-2xl border border-[#7652C8]/15 bg-[#FAF7FF] px-4 py-3 text-sm font-bold text-[#24183B] dark:border-[#B99AF7]/20 dark:bg-[#160E26] dark:text-white"
                >
                  {interest}
                </div>
              ))}
            </div>
          </div>

          <div className="rtb-card rounded-3xl p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white">
              About RajTechBox
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#24183B]/80 dark:text-[#F1E9FF]/80">
              As part of the {SITE_CONFIG.parentBrand}, RajTechBox brings together{' '}
              <strong>{totalTools} browser-based technology tools</strong> and{' '}
              <strong>{totalGuides} educational technology guides</strong> designed to run fast and
              cleanly across desktop and mobile devices.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/tools"
                className="rtb-lavender-btn inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-extrabold text-white"
              >
                <Wrench className="h-3.5 w-3.5" />
                <span>Explore Tools</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/guides/"
                className="rtb-pill-shortcut inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-extrabold text-[#713A24] dark:text-[#F5D6A6]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Read Guides</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Full 26-Website Network Grid */}
        <NetworkGrid id="network" />
      </div>
    </>
  );
}
