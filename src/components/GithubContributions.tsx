import { useState } from 'react';
import { ExternalLink, GitCommitHorizontal } from 'lucide-react';
import contribRaw from '../data/github_contributions.json';

interface ContributionDay {
  contributionCount: number;
  date: string;
  weekday: number;
}

interface Week {
  contributionDays: ContributionDay[];
}

const calendar = contribRaw.data.user.contributionsCollection;
const weeks: Week[] = calendar.contributionCalendar.weeks;
const totalContributions: number = calendar.contributionCalendar.totalContributions;
const totalCommits: number = calendar.totalCommitContributions;
const totalPRs: number = calendar.totalPullRequestContributions;

function getLevelColor(count: number): string {
  if (count === 0) return 'bg-[var(--surface-elevated)] border-[var(--border)]';
  if (count === 1) return 'bg-blue-500/35 border-blue-500/40';
  if (count === 2) return 'bg-blue-500/60 border-blue-500/70';
  if (count <= 4) return 'bg-blue-500/80 border-blue-400';
  return 'bg-blue-500 border-blue-300';
}

export default function GithubContributions() {
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  return (
    <div className="surface-card p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)]">
            <GitCommitHorizontal className="h-4 w-4 text-[var(--accent)]" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              GitHub Activity — @RishiPuli
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              {totalContributions} public contributions ({totalCommits} commits, {totalPRs} PR) in the last 12 months · Verified snapshot
            </p>
          </div>
        </div>
        <a
          href="https://github.com/RishiPuli"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          <span>View Profile</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="inline-flex gap-1" role="grid" aria-label="GitHub contribution heatmap">
          {weeks.map((week, wIdx) => (
            <div key={wIdx} className="flex flex-col gap-1">
              {week.contributionDays.map((day) => (
                <button
                  key={day.date}
                  type="button"
                  onMouseEnter={() => setHovered(day)}
                  onFocus={() => setHovered(day)}
                  aria-label={`${day.date}: ${day.contributionCount} contribution${day.contributionCount === 1 ? '' : 's'}`}
                  className={`h-2.5 w-2.5 rounded-[2px] border transition-transform hover:scale-125 ${getLevelColor(
                    day.contributionCount
                  )}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <span className="font-mono">
          {hovered
            ? `${hovered.date}: ${hovered.contributionCount} contribution${
                hovered.contributionCount === 1 ? '' : 's'
              }`
            : 'Hover or focus a cell to inspect daily activity'}
        </span>
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          <span className="h-2.5 w-2.5 rounded-[2px] border border-[var(--border)] bg-[var(--surface-elevated)]" />
          <span className="h-2.5 w-2.5 rounded-[2px] border border-blue-500/40 bg-blue-500/35" />
          <span className="h-2.5 w-2.5 rounded-[2px] border border-blue-500/70 bg-blue-500/60" />
          <span className="h-2.5 w-2.5 rounded-[2px] border border-blue-400 bg-blue-500/80" />
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
