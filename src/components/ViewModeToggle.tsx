import { useEffect, useState } from 'react';
import { Briefcase, Terminal } from 'lucide-react';

export type ViewMode = 'recruiter' | 'engineer';

export default function ViewModeToggle() {
  const [mode, setMode] = useState<ViewMode>('recruiter');

  useEffect(() => {
    const current = (document.documentElement.getAttribute('data-view') as ViewMode) || 'recruiter';
    setMode(current);

    const onSync = (e: Event) => {
      const detail = (e as CustomEvent<ViewMode>).detail;
      if (detail) setMode(detail);
    };
    window.addEventListener('viewmodechange', onSync);
    return () => window.removeEventListener('viewmodechange', onSync);
  }, []);

  const selectMode = (next: ViewMode) => {
    setMode(next);
    document.documentElement.setAttribute('data-view', next);
    localStorage.setItem('portfolio-view-mode', next);
    window.dispatchEvent(new CustomEvent('viewmodechange', { detail: next }));
  };

  return (
    <div
      role="group"
      aria-label="Content depth mode"
      className="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs"
    >
      <button
        type="button"
        onClick={() => selectMode('recruiter')}
        aria-pressed={mode === 'recruiter'}
        className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-medium transition-colors ${
          mode === 'recruiter'
            ? 'bg-[var(--accent)] text-white shadow-xs'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
        }`}
      >
        <Briefcase className="h-3 w-3" />
        <span>Recruiter</span>
      </button>
      <button
        type="button"
        onClick={() => selectMode('engineer')}
        aria-pressed={mode === 'engineer'}
        className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-medium transition-colors ${
          mode === 'engineer'
            ? 'bg-[var(--accent)] text-white shadow-xs'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
        }`}
      >
        <Terminal className="h-3 w-3" />
        <span>Engineer</span>
      </button>
    </div>
  );
}
