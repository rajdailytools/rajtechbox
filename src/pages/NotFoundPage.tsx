import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="404 — Page Not Found | RajTechBox.online"
        description="The page you requested could not be found on RajTechBox.online. Search our free developer tools or return to the homepage."
        path="/404"
        noindex
      />

      <div className="mx-auto w-full max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB] dark:bg-[#0D1E38] dark:text-[#06B6D4]">
          <Compass className="h-8 w-8" />
        </div>
        <p className="mt-5 font-mono text-sm font-bold text-[#2563EB] dark:text-[#06B6D4]">
          HTTP 404
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#172554] sm:text-4xl dark:text-white">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          The tool, category, or article URL you opened does not exist or may have moved. Search our
          catalog below or explore all tools.
        </p>

        <div className="mt-7">
          <SearchBar variant="hero" placeholder="Search working tools..." />
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Homepage
          </Link>
          <Link
            to="/tools"
            className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-[#172554] transition hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#0D1E38] dark:text-white"
          >
            Explore All Tools
          </Link>
        </div>
      </div>
    </>
  );
}
