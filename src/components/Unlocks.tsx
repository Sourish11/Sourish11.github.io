import { useEffect, useState } from 'react';

/**
 * Hidden "achievement unlocked" badges, a nod to the gamified projects on this page.
 * Anything can unlock one with: unlock('id').  Each shows once per browser.
 */
export const UNLOCKS: Record<string, { title: string; hint: string }> = {
  tour: { title: 'speed reader', hint: 'finished the 30-second tour' },
  'deep-diver': { title: 'deep diver', hint: 'opened 5 case files' },
  recruiter: { title: 'recruiter mode', hint: 'ran sudo hire sourish' },
  neo: { title: 'there is no spoon', hint: 'found the matrix' },
  'shell-found': { title: 'power user', hint: 'opened the shell' },
};

const KEY = 'unlocked-v1';

function read(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]');
  } catch {
    return [];
  }
}

export function unlock(id: string) {
  if (!UNLOCKS[id] || read().includes(id)) return;
  try {
    localStorage.setItem(KEY, JSON.stringify([...read(), id]));
  } catch {
    /* private mode: still show it this once */
  }
  window.dispatchEvent(new CustomEvent('unlock', { detail: id }));
}

export function unlockedCount() {
  return read().length;
}

export function UnlockToast() {
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    const on = (e: Event) => setId((e as CustomEvent<string>).detail);
    window.addEventListener('unlock', on);
    return () => window.removeEventListener('unlock', on);
  }, []);

  useEffect(() => {
    if (!id) return;
    const t = window.setTimeout(() => setId(null), 4200);
    return () => window.clearTimeout(t);
  }, [id]);

  const u = id ? UNLOCKS[id] : null;
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed right-4 top-16 z-[80]">
      {u && (
        <div key={id} className="unlock-pop flex items-center gap-3 border border-term-secondary bg-term-bg px-4 py-3 glow-toast">
          <span aria-hidden="true" className="text-2xl text-term-secondary">★</span>
          <span>
            <span className="block text-xs uppercase tracking-widest text-term-secondary">achievement unlocked</span>
            <span className="block font-bold uppercase text-term-primary">{u.title}</span>
            <span className="block text-xs text-term-muted">
              {u.hint} · {unlockedCount()}/{Object.keys(UNLOCKS).length} found
            </span>
          </span>
        </div>
      )}
    </div>
  );
}
