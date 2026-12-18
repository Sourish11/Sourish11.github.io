import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { projects } from '../data/projects';
import { experience } from '../data/experience';
import { skillGroups } from '../data/skills';
import { profile } from '../data/profile';
import { openCase } from '../hooks/useHashRoute';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { UNLOCKS, unlock } from './Unlocks';

type Line = { id: number; kind: 'in' | 'out' | 'err'; body: ReactNode };

const SECTIONS = ['about', 'experience', 'skills', 'projects', 'achievements', 'contact'];

const COMMANDS: Record<string, string> = {
  help: 'list commands',
  achievements: 'badges you have found so far',
  ls: 'list projects',
  open: 'open <project>: open a case file',
  cd: 'cd <section>: jump to a section',
  whoami: 'who is this',
  experience: 'where i have worked',
  skills: 'what i work with',
  now: 'what i am building right now',
  contact: 'ways to reach me',
  email: 'copy my email',
  github: 'open my github',
  random: 'open a random case file',
  tour: 'the 30-second tour',
  clear: 'clear the screen',
  exit: 'close the shell',
};


function slugMatch(arg: string) {
  const a = arg.toLowerCase().replace(/[\s_]+/g, '-');
  return (
    projects.find((p) => p.slug === a) ??
    projects.find((p) => p.name.toLowerCase().replace(/[\s_]+/g, '-') === a) ??
    projects.find((p) => p.slug.startsWith(a) || p.name.toLowerCase().startsWith(arg.toLowerCase()))
  );
}

function complete(input: string): string {
  const parts = input.split(/\s+/);
  if (parts.length === 1) {
    const hit = Object.keys(COMMANDS).filter((c) => c.startsWith(parts[0]));
    return hit.length === 1 ? `${hit[0]} ` : input;
  }
  const [cmd, arg = ''] = parts;
  const pool = cmd === 'cd' ? SECTIONS : cmd === 'open' || cmd === 'cat' ? projects.map((p) => p.slug) : [];
  const hit = pool.filter((s) => s.startsWith(arg.toLowerCase()));
  return hit.length === 1 ? `${cmd} ${hit[0]}` : input;
}

let nextId = 0;

export function Shell() {
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<Line[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  // On phones the button tucks away while you scroll down (so it never covers text)
  // and comes back as soon as you scroll up.
  const [tucked, setTucked] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setTucked(y > last && y > 200);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const print = useCallback((kind: Line['kind'], body: ReactNode) => {
    setLines((l) => [...l, { id: nextId++, kind, body }]);
  }, []);

  const greet = useCallback(() => {
    print(
      'out',
      <>
        <span className="text-term-secondary">sourish-os v2.0</span> — you found the real shell.
        <br />
        type <b>help</b>, or try <b>ls</b> then <b>open hunter</b>. tab completes, ↑ ↓ walks history.
      </>,
    );
  }, [print]);

  // Global shortcuts: ` or Ctrl/Cmd+K toggle, Esc closes. Ignore while typing elsewhere.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typingElsewhere =
        t && t !== inputRef.current && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
      const isToggle = (e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '`' && !typingElsewhere);
      if (isToggle) {
        if (document.querySelector('[role="dialog"][aria-labelledby="case-title"]') && !open) return;
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === 'Escape' && open) {
        e.preventDefault();
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-shell', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-shell', onOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      restoreRef.current = document.activeElement as HTMLElement | null;
      if (lines.length === 0) greet();
      unlock('shell-found');
      const t = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(t);
    }
    restoreRef.current?.focus?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const run = (raw: string) => {
    const text = raw.trim();
    print('in', text);
    if (!text) return;
    setHistory((h) => [...h, text]);
    setCursor(-1);
    const [cmd, ...args] = text.split(/\s+/);
    const arg = args.join(' ');

    switch (cmd.toLowerCase()) {
      case 'help':
        print(
          'out',
          <div className="grid grid-cols-[7rem_1fr] gap-x-3">
            {Object.entries(COMMANDS).map(([c, d]) => (
              <div key={c} className="contents">
                <span className="text-term-secondary">{c}</span>
                <span className="text-term-primary/80">{d}</span>
              </div>
            ))}
            <span className="col-span-2 mt-1 text-term-muted"># there are a few secret commands too.</span>
          </div>,
        );
        break;
      case 'ls':
        print(
          'out',
          <div className="grid gap-x-4 sm:grid-cols-[10rem_6rem_1fr]">
            {projects.map((p) => (
              <div key={p.slug} className="contents">
                <button
                  type="button"
                  className="text-left text-term-secondary underline-offset-2 hover:underline"
                  onClick={() => {
                    setOpen(false);
                    openCase(p.slug);
                  }}
                >
                  {p.slug}/
                </button>
                <span className="hidden text-term-muted sm:inline">{p.status.toLowerCase()}</span>
                <span className="hidden truncate text-term-primary/80 sm:inline">{p.tagline}</span>
              </div>
            ))}
          </div>,
        );
        break;
      case 'open':
      case 'cat': {
        if (!arg) {
          print('err', 'usage: open <project>   (try: ls)');
          break;
        }
        const p = slugMatch(arg);
        if (!p) {
          print('err', `open: ${arg}: no such project. try ls`);
          break;
        }
        print('out', `opening case file ${p.slug}…`);
        window.setTimeout(() => {
          setOpen(false);
          openCase(p.slug);
        }, reduced ? 0 : 250);
        break;
      }
      case 'random': {
        const p = projects[Math.floor(Math.random() * projects.length)];
        print('out', <>🎲 <b>{p.name}</b>: {p.plain}</>);
        window.setTimeout(() => {
          setOpen(false);
          openCase(p.slug);
        }, reduced ? 0 : 1600);
        break;
      }
      case 'cd': {
        const target = arg.replace(/^[~/.]+/, '').toLowerCase() || 'hero';
        const id = target === 'hero' || target === '' ? 'hero' : SECTIONS.find((s) => s.startsWith(target));
        if (!id) {
          print('err', `cd: ${arg}: no such section. sections: ${SECTIONS.join(' ')}`);
          break;
        }
        setOpen(false);
        document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        break;
      }
      case 'whoami':
        print('out', profile.bio);
        break;
      case 'now':
        print('out', <>currently {profile.now}.</>);
        break;
      case 'experience':
        print(
          'out',
          <ul>
            {experience.map((e) => (
              <li key={e.org}>
                <span className="text-term-secondary">{e.role}</span> @ {e.org}{' '}
                <span className="text-term-muted">
                  ({e.start} — {e.end})
                </span>
              </li>
            ))}
          </ul>,
        );
        break;
      case 'skills':
        print(
          'out',
          <ul>
            {skillGroups.map((g) => (
              <li key={g.label}>
                <span className="text-term-secondary">{g.label}:</span> {g.skills.map((s) => s.name).join(', ')}
              </li>
            ))}
          </ul>,
        );
        break;
      case 'contact':
        print(
          'out',
          <>
            github → <a className="underline" href={profile.links.github} target="_blank" rel="noreferrer">{profile.links.github}</a>
            <br />
            linkedin → <a className="underline" href={profile.links.linkedin} target="_blank" rel="noreferrer">{profile.links.linkedin}</a>
            <br />
            email → {profile.links.email} <span className="text-term-muted">(type email to copy)</span>
          </>,
        );
        break;
      case 'email':
        navigator.clipboard?.writeText(profile.links.email).catch(() => {});
        print('out', `copied ${profile.links.email} to your clipboard ✓`);
        break;
      case 'github':
        window.open(profile.links.github, '_blank', 'noopener');
        print('out', 'opening github in a new tab…');
        break;
      case 'achievements': {
        const got = (() => { try { return JSON.parse(localStorage.getItem('unlocked-v1') ?? '[]') as string[]; } catch { return []; } })();
        print(
          'out',
          <ul>
            {Object.entries(UNLOCKS).map(([k, u]) => (
              <li key={k} className={got.includes(k) ? 'text-term-secondary' : 'text-term-muted'}>
                {got.includes(k) ? '★ ' + u.title + ' — ' + u.hint : '☆ ??? (keep exploring)'}
              </li>
            ))}
          </ul>,
        );
        break;
      }
      case 'tour':
        setOpen(false);
        window.setTimeout(() => window.dispatchEvent(new Event('open-tour')), 150);
        break;
      case 'clear':
        setLines([]);
        break;
      case 'exit':
      case 'q':
        setOpen(false);
        break;
      case 'sudo':
        if (/hire/i.test(arg)) {
          unlock('recruiter');
          print(
            'out',
            <>
              <span className="text-term-secondary">[sudo] password for recruiter:</span> ********
              <br />
              access granted. running <b>contact</b>…
            </>,
          );
          window.setTimeout(() => run('contact'), 400);
        } else {
          print('err', 'sourish is not in the sudoers file. this incident will be reported. (try: sudo hire sourish)');
        }
        break;
      case 'hire':
        print('out', 'smart move. try: sudo hire sourish');
        break;
      case 'rm':
        print('err', /-rf/.test(arg) ? 'nice try. this portfolio has 1,200+ tests and a backup.' : 'rm: permission denied');
        break;
      case 'vim':
        print('out', 'you are now trapped in vim. just kidding: type exit.');
        break;
      case 'coffee':
        print('out', '☕ brewing… this is how 61 merge requests happen.');
        break;
      case 'matrix':
        if (reduced) {
          print('out', 'wake up, neo. (the rain is off because your system asks for reduced motion.)');
          break;
        }
        print('out', 'wake up, neo…');
        unlock('neo');
        setOpen(false);
        window.setTimeout(() => window.dispatchEvent(new Event('matrix')), 200);
        break;
      default:
        print('err', `command not found: ${cmd}. type help`);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      run(input);
      setInput('');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      setInput((v) => complete(v));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      const c = cursor === -1 ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(c);
      setInput(history[c]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cursor === -1) return;
      const c = cursor + 1;
      if (c >= history.length) {
        setCursor(-1);
        setInput('');
      } else {
        setCursor(c);
        setInput(history[c]);
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  const chips = ['help', 'ls', 'tour', 'random', 'sudo hire sourish'];

  return (
    <>
      <button
        id="shell-fab"
        type="button"
        onFocus={() => setTucked(false)}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="shell"
        className={`shell-fab fixed bottom-4 left-4 transition-transform duration-200 ${tucked && !open ? 'max-sm:translate-y-24' : ''} z-[55] flex items-center gap-2 border border-term-primary bg-term-bg px-3 py-2 max-sm:bottom-3 max-sm:left-auto max-sm:right-3 text-sm text-term-primary glow-toast hover:bg-term-primary hover:text-term-bg focus-visible:bg-term-primary focus-visible:text-term-bg focus:outline-none`}
      >
        <span aria-hidden="true">&gt;_</span>
        <span className="sr-only sm:not-sr-only">{open ? 'close shell' : 'open shell'}</span>
        <kbd className="hidden border border-current px-1 text-xs opacity-70 sm:inline">ctrl k</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.section
            id="shell"
            role="dialog"
            aria-label="Interactive shell"
            className="fixed inset-x-0 bottom-0 z-[60] mx-auto flex h-[min(70vh,32rem)] max-w-4xl flex-col border border-b-0 border-term-primary bg-black/95 backdrop-blur glow-toast sm:bottom-16 sm:border-b"
            initial={reduced ? false : { y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { y: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 34 }}
          >
            <div className="flex items-center gap-2 bg-term-primary px-3 py-1 text-term-bg">
              <span aria-hidden="true">●</span>
              <span className="font-bold uppercase tracking-wider">guest@sourish: ~</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close shell"
                className="ml-auto px-3 py-1 font-bold max-sm:text-lg hover:bg-term-bg hover:text-term-primary focus-visible:bg-term-bg focus-visible:text-term-primary focus:outline-none"
              >
                [x]
              </button>
            </div>
            <div
              ref={scrollRef}
              className="flex-1 space-y-1 overflow-y-auto p-4 text-sm"
              onClick={() => inputRef.current?.focus()}
              aria-live="polite"
            >
              {lines.map((l) => (
                <div key={l.id} className={l.kind === 'err' ? 'text-term-error' : 'text-term-primary'}>
                  {l.kind === 'in' ? (
                    <>
                      <span className="text-term-muted">guest@sourish:~$ </span>
                      {l.body}
                    </>
                  ) : (
                    l.body
                  )}
                </div>
              ))}
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex items-center"
              >
                <label htmlFor="shell-input" className="whitespace-nowrap text-term-muted">
                  guest@sourish:~$&nbsp;
                </label>
                <input
                  id="shell-input"
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  aria-label="Shell command"
                  className="min-w-0 flex-1 bg-transparent text-term-primary caret-term-primary outline-none focus-visible:!outline-none focus-visible:!shadow-none"
                />
              </form>
            </div>
            <div className="flex flex-wrap gap-2 border-t border-term-border px-3 py-2 text-xs">
              {chips.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    run(c);
                    inputRef.current?.focus();
                  }}
                  className="shrink-0 border border-term-border px-2 py-0.5 text-term-muted hover:border-term-primary hover:text-term-primary focus-visible:border-term-primary focus:outline-none"
                >
                  {c}
                </button>
              ))}
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

