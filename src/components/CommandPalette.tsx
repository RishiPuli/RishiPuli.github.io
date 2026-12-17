import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Check,
  Code2,
  FileText,
  FolderGit2,
  Mail,
  Search,
  Sun,
  Terminal,
  User,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

interface PaletteItem {
  id: string;
  title: string;
  subtitle: string;
  group: 'Pages' | 'Featured Projects' | 'Actions';
  keywords: string;
  href?: string;
  external?: boolean;
  action?: () => void;
  icon: 'page' | 'project' | 'action' | 'resume' | 'mail';
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: PaletteItem[] = useMemo(
    () => [
      {
        id: 'nav-home',
        title: 'Home',
        subtitle: 'Overview, featured systems, skills & timeline',
        group: 'Pages',
        keywords: 'home index overview hero',
        href: '/',
        icon: 'page',
      },
      {
        id: 'nav-projects',
        title: 'Projects & Case Studies',
        subtitle: 'Filter and explore AutoDev, MedIntel, Interview.AI, AgriTech',
        group: 'Pages',
        keywords: 'projects case studies search filter',
        href: '/projects',
        icon: 'project',
      },
      {
        id: 'nav-about',
        title: 'About & Engineering Philosophy',
        subtitle: 'Academic background, hard problems solved & beyond the resume',
        group: 'Pages',
        keywords: 'about philosophy srmist education beyond resume',
        href: '/about',
        icon: 'page',
      },
      {
        id: 'nav-resume',
        title: 'Resume Preview & Download',
        subtitle: 'In-browser resume view and verified PDF download',
        group: 'Pages',
        keywords: 'resume pdf cv download',
        href: '/resume',
        icon: 'resume',
      },
      {
        id: 'nav-contact',
        title: 'Contact',
        subtitle: 'Email, GitHub, LinkedIn & availability',
        group: 'Pages',
        keywords: 'contact email linkedin github hire',
        href: '/contact',
        icon: 'mail',
      },
      {
        id: 'proj-autodev',
        title: 'AutoDev — 7-Agent Engineering Platform',
        subtitle: 'CrewAI, FastAPI, FAISS RAG, Pytest self-healing (90.48% pass)',
        group: 'Featured Projects',
        keywords: 'autodev crewai faiss rag ollama agents docker',
        href: '/projects/autodev',
        icon: 'project',
      },
      {
        id: 'proj-medintel',
        title: 'MedIntel — Healthcare Predictive Analytics',
        subtitle: 'XGBoost + SHAP (0.86 AUC), BM25 + SupCon retrieval (91.27% R@10)',
        group: 'Featured Projects',
        keywords: 'medintel healthcare xgboost shap bm25 retrieval hipaa',
        href: '/projects/medintel',
        icon: 'project',
      },
      {
        id: 'proj-interview',
        title: 'Interview.AI — Mock Interview Platform',
        subtitle: 'AI interview platform blueprint (Pending Source Verification)',
        group: 'Featured Projects',
        keywords: 'interview.ai mock interview voice monaco radar',
        href: '/projects/interview-ai',
        icon: 'project',
      },
      {
        id: 'proj-agritech',
        title: 'AgriTech — Plant Disease Detection',
        subtitle: 'EfficientNetB0, HSV LeafSegmenter, Flask REST API',
        group: 'Featured Projects',
        keywords: 'agritech agriscan plant disease efficientnet opencv flask',
        href: '/projects/agritech',
        icon: 'project',
      },
      {
        id: 'act-copy-email',
        title: 'Copy Email Address',
        subtitle: PROFILE.email,
        group: 'Actions',
        keywords: 'copy email gmail clipboard',
        icon: 'mail',
        action: async () => {
          await navigator.clipboard.writeText(PROFILE.email).catch(() => {});
          setCopiedMsg(true);
          setTimeout(() => {
            setCopiedMsg(false);
            setOpen(false);
          }, 900);
        },
      },
      {
        id: 'act-download-resume',
        title: 'Download Resume PDF',
        subtitle: '/resume.pdf',
        group: 'Actions',
        keywords: 'download resume pdf',
        href: '/resume.pdf',
        icon: 'resume',
      },
      {
        id: 'act-mode-recruiter',
        title: 'Switch to Recruiter Mode',
        subtitle: 'Concise impact summaries, skills & hiring overview',
        group: 'Actions',
        keywords: 'recruiter mode toggle view',
        icon: 'action',
        action: () => {
          document.documentElement.setAttribute('data-view', 'recruiter');
          localStorage.setItem('portfolio-view-mode', 'recruiter');
          window.dispatchEvent(new CustomEvent('viewmodechange', { detail: 'recruiter' }));
          setOpen(false);
        },
      },
      {
        id: 'act-mode-engineer',
        title: 'Switch to Engineer Mode',
        subtitle: 'Deep architecture, trade-offs, metrics & limitations',
        group: 'Actions',
        keywords: 'engineer mode toggle technical view',
        icon: 'action',
        action: () => {
          document.documentElement.setAttribute('data-view', 'engineer');
          localStorage.setItem('portfolio-view-mode', 'engineer');
          window.dispatchEvent(new CustomEvent('viewmodechange', { detail: 'engineer' }));
          setOpen(false);
        },
      },
      {
        id: 'act-theme-toggle',
        title: 'Toggle Dark / Light Theme',
        subtitle: 'Switch color appearance (saved locally)',
        group: 'Actions',
        keywords: 'theme dark light mode color',
        icon: 'action',
        action: () => {
          const isLight = document.documentElement.classList.contains('light');
          const next = isLight ? 'dark' : 'light';
          document.documentElement.classList.toggle('light', next === 'light');
          localStorage.setItem('portfolio-theme', next);
          window.dispatchEvent(new CustomEvent('themechange', { detail: next }));
          setOpen(false);
        },
      },
      {
        id: 'act-github',
        title: 'Open GitHub Profile',
        subtitle: PROFILE.github,
        group: 'Actions',
        keywords: 'github repositories code rishipuli',
        href: PROFILE.github,
        external: true,
        icon: 'action',
      },
      {
        id: 'act-linkedin',
        title: 'Open LinkedIn Profile',
        subtitle: PROFILE.linkedin,
        group: 'Actions',
        keywords: 'linkedin profile network',
        href: PROFILE.linkedin,
        external: true,
        icon: 'action',
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.title.toLowerCase().includes(q) ||
        it.subtitle.toLowerCase().includes(q) ||
        it.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const executeItem = (item: PaletteItem) => {
    if (item.action) {
      item.action();
      return;
    }
    if (item.href) {
      setOpen(false);
      if (item.external) {
        window.open(item.href, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = item.href;
      }
    }
  };

  const onInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      executeItem(filtered[selectedIndex]);
    }
  };

  if (!open) return null;

  const renderIcon = (item: PaletteItem) => {
    if (item.id === 'act-copy-email' && copiedMsg) {
      return <Check className="h-4 w-4 text-[var(--success)]" />;
    }
    switch (item.icon) {
      case 'project':
        return <FolderGit2 className="h-4 w-4 text-[var(--accent)]" />;
      case 'resume':
        return <FileText className="h-4 w-4 text-[var(--text-secondary)]" />;
      case 'mail':
        return <Mail className="h-4 w-4 text-[var(--text-secondary)]" />;
      case 'action':
        if (item.id.includes('recruiter')) return <Briefcase className="h-4 w-4 text-[var(--text-secondary)]" />;
        if (item.id.includes('engineer')) return <Terminal className="h-4 w-4 text-[var(--text-secondary)]" />;
        if (item.id.includes('theme')) return <Sun className="h-4 w-4 text-[var(--text-secondary)]" />;
        return <Code2 className="h-4 w-4 text-[var(--text-secondary)]" />;
      default:
        return <User className="h-4 w-4 text-[var(--text-secondary)]" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-20 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Search pages, projects, or actions..."
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close command palette"
            className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-[var(--text-muted)]">
              No matching pages or actions for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => executeItem(item)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left transition-colors ${
                    active ? 'bg-[var(--surface-elevated)]' : 'hover:bg-[var(--surface-elevated)]/60'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)]">
                      {renderIcon(item)}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-[var(--text-primary)]">
                        {item.id === 'act-copy-email' && copiedMsg ? 'Copied to clipboard!' : item.title}
                      </div>
                      <div className="truncate text-xs text-[var(--text-muted)]">{item.subtitle}</div>
                    </div>
                  </div>
                  <div className="ml-3 flex shrink-0 items-center gap-2">
                    <span className="hidden rounded border border-[var(--border)] px-1.5 py-0.5 text-[10px] font-mono text-[var(--text-muted)] sm:inline-block">
                      {item.group}
                    </span>
                    {active && <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)]" />}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg)]/60 px-4 py-2 text-[11px] text-[var(--text-muted)]">
          <div className="flex items-center gap-3">
            <span><kbd className="rounded border border-[var(--border)] px-1 py-0.5 font-mono">↑↓</kbd> navigate</span>
            <span><kbd className="rounded border border-[var(--border)] px-1 py-0.5 font-mono">↵</kbd> select</span>
            <span><kbd className="rounded border border-[var(--border)] px-1 py-0.5 font-mono">esc</kbd> close</span>
          </div>
          <span className="font-mono">Ctrl/Cmd + K</span>
        </div>
      </div>
    </div>
  );
}
