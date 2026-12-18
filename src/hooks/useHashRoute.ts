import { useCallback, useEffect, useState } from 'react';

const PREFIX = '#case/';

// The hash the page had before a case file opened, restored on close.
let returnHash = '';

function read(): string | null {
  if (typeof window === 'undefined') return null;
  const h = window.location.hash;
  return h.startsWith(PREFIX) ? decodeURIComponent(h.slice(PREFIX.length)) : null;
}

/**
 * The open case file lives in the URL (#case/<slug>) so it can be linked to,
 * survives a refresh and closes with the browser back button.
 */
export function useCaseRoute() {
  const [slug, setSlug] = useState<string | null>(read);

  useEffect(() => {
    const onHash = () => setSlug(read());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const open = useCallback((next: string) => {
    if (read() === next) return;
    if (read() === null) returnHash = window.location.hash;
    window.location.hash = `${PREFIX}${encodeURIComponent(next)}`;
  }, []);

  const close = useCallback(() => {
    if (read() === null) return;
    // Put back the previous hash without jumping the page or adding a history entry.
    history.replaceState(null, '', window.location.pathname + window.location.search + returnHash);
    setSlug(null);
  }, []);

  return { slug, open, close };
}


/** Lets anything (e.g. the shell) open a case file without prop drilling. */
export function openCase(slug: string) {
  if (read() === null) returnHash = window.location.hash;
  window.location.hash = `${PREFIX}${encodeURIComponent(slug)}`;
}
