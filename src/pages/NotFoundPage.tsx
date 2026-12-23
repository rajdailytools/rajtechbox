import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="404 — Page Not Found | RajTechBox.online"
        description="The page you requested could not be found on RajTechBox.online. Search our free technology tools or return to the homepage."
        path="/404"
        noindex
      />

      <div className="mx-auto w-full max-w-2xl px-4 py-16 text-center sm:px-6 sm:py-20">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#F1E9FF] to-[#B99AF7]/60 text-[#7652C8] shadow-md dark:from-[#2E204A] dark:to-[#1E1433] dark:text-[#F5D6A6]">
          <Compass className="h-8 w-8" />
        </div>
        <p className="mt-5 font-mono text-sm font-extrabold text-[#A65A2E] dark:text-[#F5D6A6]">
          HTTP 404
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#24183B] sm:text-4xl dark:text-white">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#24183B]/75 sm:text-base dark:text-[#F1E9FF]/75">
          The tool, category, or country page you opened does not exist or may have moved. Search
          our tools catalog below or return home.
        </p>

        <div className="mt-7">
          <SearchBar placeholder="Search working tech tools..." />
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="rtb-bronze-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Homepage
          </Link>
          <Link
            to="/tools"
            className="rtb-pill-shortcut rounded-full px-6 py-3 text-sm font-extrabold text-[#713A24] dark:text-[#F5D6A6]"
          >
            Explore All Tools
          </Link>
        </div>
      </div>
    </>
  );
}
