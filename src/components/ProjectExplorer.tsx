import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  Search,
} from 'lucide-react';

export interface ProjectSummaryItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: 'Agentic AI' | 'Healthcare ML' | 'AI Platform' | 'Computer Vision';
  date: string;
  status: 'Verified Repository' | 'Pending Source Verification';
  repoUrl?: string;
  stack: string[];
  highlightsRecruiter: string[];
  highlightsEngineer: string[];
  metrics: { label: string; value: string; context: string }[];
  limitationsSummary: string;
}

interface Props {
  projects: ProjectSummaryItem[];
}

const CATEGORIES = ['All', 'Agentic AI', 'Healthcare ML', 'AI Platform', 'Computer Vision'] as const;

export default function ProjectExplorer({ projects }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [projects, query, category]);

  return (
    <div>
      {/* Controls */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects by domain">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-hover)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by tech or keyword..."
            aria-label="Filter projects by technology or keyword"
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-1.5 pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
      </div>

      {/* Project Grid */}
      {filtered.length === 0 ? (
        <div className="surface-card p-10 text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            No projects match &ldquo;{query}&rdquo; in {category}.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filtered.map((project) => {
            const isExpanded = expandedSlug === project.slug;
            const isVerified = project.status === 'Verified Repository';
            return (
              <article
                key={project.slug}
                className="surface-card surface-card-interactive p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-2xl">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[11px] font-mono text-[var(--text-secondary)]">
                        {project.category}
                      </span>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {project.date}
                      </span>
                      {isVerified ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--success-soft)] px-2 py-0.5 text-[11px] font-mono text-[var(--success)]">
                          <CheckCircle2 className="h-3 w-3" />
                          Verified Repo
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--warning-soft)] px-2 py-0.5 text-[11px] font-mono text-[var(--warning)]">
                          <Clock className="h-3 w-3" />
                          Pending Repo Verification
                        </span>
                      )}
                    </div>

                    <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                      <a
                        href={`/projects/${project.slug}`}
                        className="hover:text-[var(--accent-hover)] transition-colors"
                      >
                        {project.title}
                      </a>
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    <a
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Key Metrics Strip */}
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {project.metrics.slice(0, 4).map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg)]/70 p-3"
                    >
                      <div className="text-base font-semibold font-mono text-[var(--text-primary)]">
                        {m.value}
                      </div>
                      <div className="text-[11px] font-medium text-[var(--text-secondary)]">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mode-aware highlights */}
                <div className="recruiter-only mt-4">
                  <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                    {project.highlightsRecruiter.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="engineer-only mt-4">
                  <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                    {project.highlightsEngineer.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--success)]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack & Expandable Technical Notes */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[11px] font-mono text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedSlug(isExpanded ? null : project.slug)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-hover)] hover:underline"
                  >
                    <span>{isExpanded ? 'Hide Technical Scope' : 'Inspect Limitations & Scope'}</span>
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {isExpanded && (
                  <div className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                    <div className="mb-1 font-mono font-semibold text-[var(--text-primary)]">
                      Audited Scope & Known Limitations
                    </div>
                    <p>{project.limitationsSummary}</p>
                    <div className="mt-2">
                      <a
                        href={`/projects/${project.slug}#architecture`}
                        className="font-mono text-[var(--accent-hover)] hover:underline"
                      >
                        Open interactive architecture diagram →
                      </a>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
