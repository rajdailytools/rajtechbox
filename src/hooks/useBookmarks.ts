import { useCallback, useEffect, useState } from 'react';

const BOOKMARKS_KEY = 'rajtechbox-bookmarks';
const CHANGE_EVENT = 'rajtechbox:bookmarks-updated';

function readBookmarks(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>(readBookmarks);

  useEffect(() => {
    const sync = () => setBookmarks(readBookmarks());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const toggleBookmark = useCallback((slug: string) => {
    const current = readBookmarks();
    const exists = current.includes(slug);
    const updated = exists ? current.filter((item) => item !== slug) : [...current, slug];
    try {
      window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
    setBookmarks(updated);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const isBookmarked = useCallback((slug: string) => bookmarks.includes(slug), [bookmarks]);

  return { bookmarks, toggleBookmark, isBookmarked };
}
