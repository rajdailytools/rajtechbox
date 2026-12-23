import { useCallback, useEffect, useState } from 'react';
import { getCountryBySlug, type CountryConfig } from '../data/countries';

const COUNTRY_KEY = 'rajtechbox-country';
const CHANGE_EVENT = 'rajtechbox:country-updated';

function readSavedCountrySlug(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(COUNTRY_KEY);
    if (!val) return null;
    return getCountryBySlug(val) ? val : null;
  } catch {
    return null;
  }
}

export function useCountryPreference() {
  const [savedSlug, setSavedSlug] = useState<string | null>(readSavedCountrySlug);

  useEffect(() => {
    const sync = () => setSavedSlug(readSavedCountrySlug());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const setSavedCountry = useCallback((slug: string | null) => {
    try {
      if (slug && getCountryBySlug(slug)) {
        window.localStorage.setItem(COUNTRY_KEY, slug);
      } else {
        window.localStorage.removeItem(COUNTRY_KEY);
      }
    } catch {
      // Ignore restricted storage errors
    }
    setSavedSlug(slug && getCountryBySlug(slug) ? slug : null);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const savedCountry: CountryConfig | undefined = savedSlug
    ? getCountryBySlug(savedSlug)
    : undefined;

  return { savedSlug, savedCountry, setSavedCountry };
}
