import { useMemo, useState } from 'react';
import { CheckCircle2, Clock, FileCode2, Info } from 'lucide-react';
import { PROJECT_ARCHITECTURES, type ArchNode } from '../data/architecture';

interface Props {
  slug: string;
}

const LAYER_STYLES: Record<
  ArchNode['layer'],
  { stroke: string; badgeBg: string; badgeText: string; label: string }
> = {
  client: {
    stroke: '#3b82f6',
    badgeBg: 'rgba(59, 130, 246, 0.14)',
    badgeText: '#60a5fa',
    label: 'Interface / API',
  },
  orchestration: {
    stroke: '#6366f1',
    badgeBg: 'rgba(99, 102, 241, 0.14)',
    badgeText: '#818cf8',
    label: 'Orchestration',
  },
  agent: {
    stroke: '#0ea5e9',
    badgeBg: 'rgba(14, 165, 233, 0.14)',
    badgeText: '#38bdf8',
    label: 'Autonomous Agent',
  },
  ml: {
    stroke: '#10b981',
    badgeBg: 'rgba(16, 185, 129, 0.14)',
    badgeText: '#34d399',
    label: 'ML / Retrieval / CV',
  },
  data: {
    stroke: '#f59e0b',
    badgeBg: 'rgba(245, 158, 11, 0.14)',
    badgeText: '#fbbf24',
    label: 'Data / Vector Store',
  },
  infra: {
    stroke: '#8b5cf6',
    badgeBg: 'rgba(139, 92, 246, 0.14)',
    badgeText: '#a78bfa',
    label: 'Runtime / Persistence',
  },
};

export default function ArchitectureDiagram({ slug }: Props) {
  const arch = PROJECT_ARCHITECTURES[slug];
  const [selectedId, setSelectedId] = useState<string>(arch?.nodes[0]?.id ?? '');

  const nodeMap = useMemo(() => {
    const map = new Map<string, ArchNode>();
    if (arch) {
      for (const n of arch.nodes) map.set(n.id, n);
    }
    return map;
  }, [arch]);

  if (!arch) return null;

  const selectedNode = nodeMap.get(selectedId) ?? arch.nodes[0];
  const connectedIds = new Set<string>([selectedNode.id]);
  for (const edge of arch.edges) {
    if (edge.from === selectedNode.id) connectedIds.add(edge.to);
    if (edge.to === selectedNode.id) connectedIds.add(edge.from);
  }

  return (
    <div className="surface-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-5 py-3.5">
        <div>
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">{arch.title}</h3>
          <p className="text-xs text-[var(--text-muted)]">{arch.subtitle}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-mono text-[var(--text-secondary)]">
          <Info className="h-3 w-3 text-[var(--accent)]" />
          Interactive Diagram
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* SVG Canvas */}
        <div className="overflow-x-auto border-b border-[var(--border)] bg-[var(--bg)]/50 p-4 lg:col-span-8 lg:border-b-0 lg:border-r">
          <svg
            viewBox={`0 0 ${arch.width} ${arch.height}`}
            className="h-auto w-full min-w-[520px] lg:min-w-0"
            role="img"
            aria-label={arch.title}
          >
            <defs>
              <marker
                id={`arrow-${slug}`}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
              </marker>
              <marker
                id={`arrow-active-${slug}`}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
            </defs>

            {/* Edges */}
            {arch.edges.map((edge, idx) => {
              const from = nodeMap.get(edge.from);
              const to = nodeMap.get(edge.to);
              if (!from || !to) return null;

              const fw = from.w ?? 160;
              const fh = from.h ?? 64;
              const tw = to.w ?? 160;
              const th = to.h ?? 64;

              const x1 = from.x + fw / 2;
              const y1 = from.y + fh / 2;
              const x2 = to.x + tw / 2;
              const y2 = to.y + th / 2;

              // Determine clean anchor points on box edges
              const dx = x2 - x1;
              const dy = y2 - y1;
              let sx = x1;
              let sy = y1;
              let ex = x2;
              let ey = y2;

              if (Math.abs(dx) >= Math.abs(dy)) {
                sx = dx >= 0 ? from.x + fw : from.x;
                ex = dx >= 0 ? to.x : to.x + tw;
              } else {
                sy = dy >= 0 ? from.y + fh : from.y;
                ey = dy >= 0 ? to.y : to.y + th;
              }

              const mx = (sx + ex) / 2;
              const my = (sy + ey) / 2;
              const isHighlighted =
                edge.from === selectedNode.id || edge.to === selectedNode.id;

              const pathD =
                Math.abs(dx) >= Math.abs(dy)
                  ? `M ${sx} ${sy} C ${mx} ${sy}, ${mx} ${ey}, ${ex} ${ey}`
                  : `M ${sx} ${sy} C ${sx} ${my}, ${ex} ${my}, ${ex} ${ey}`;

              return (
                <g key={`${edge.from}-${edge.to}-${idx}`}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isHighlighted ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeWidth={isHighlighted ? 2 : 1.3}
                    strokeDasharray={edge.dashed ? '5 4' : undefined}
                    markerEnd={`url(#${isHighlighted ? `arrow-active-${slug}` : `arrow-${slug}`})`}
                    opacity={isHighlighted ? 1 : 0.72}
                  />
                  {edge.label && (
                    <g transform={`translate(${mx}, ${my - 6})`}>
                      <rect
                        x={-edge.label.length * 3.1 - 6}
                        y={-9}
                        width={edge.label.length * 6.2 + 12}
                        height={16}
                        rx={4}
                        fill="var(--surface)"
                        stroke="var(--border)"
                      />
                      <text
                        textAnchor="middle"
                        y={2}
                        fill={isHighlighted ? 'var(--accent-hover)' : 'var(--text-muted)'}
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {edge.label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Nodes */}
            {arch.nodes.map((node) => {
              const w = node.w ?? 160;
              const h = node.h ?? 64;
              const style = LAYER_STYLES[node.layer];
              const isSelected = node.id === selectedNode.id;
              const isNeighbor = connectedIds.has(node.id);

              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.label}: ${node.sublabel}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                  style={{ cursor: 'pointer', outline: 'none' }}
                  opacity={isNeighbor ? 1 : 0.55}
                >
                  <rect
                    width={w}
                    height={h}
                    rx={10}
                    fill={isSelected ? 'var(--surface-elevated)' : 'var(--surface)'}
                    stroke={isSelected ? style.stroke : 'var(--border-strong)'}
                    strokeWidth={isSelected ? 2 : 1.1}
                  />
                  <rect
                    x={0}
                    y={0}
                    width={4}
                    height={h}
                    rx={2}
                    fill={style.stroke}
                  />
                  <text
                    x={14}
                    y={26}
                    fill="var(--text-primary)"
                    fontSize="12.5"
                    fontWeight="600"
                    fontFamily="Inter, system-ui, sans-serif"
                  >
                    {node.label}
                  </text>
                  <text
                    x={14}
                    y={44}
                    fill="var(--text-muted)"
                    fontSize="10.2"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.sublabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Node Inspector */}
        <div className="flex flex-col justify-between p-5 lg:col-span-4">
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span
                className="rounded-md px-2 py-0.5 text-[11px] font-mono font-medium"
                style={{
                  backgroundColor: LAYER_STYLES[selectedNode.layer].badgeBg,
                  color: LAYER_STYLES[selectedNode.layer].badgeText,
                }}
              >
                {LAYER_STYLES[selectedNode.layer].label}
              </span>
              {selectedNode.verifiedStatus === 'verified' ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--success)]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Source Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--warning)]">
                  <Clock className="h-3.5 w-3.5" />
                  Planned Scope
                </span>
              )}
            </div>

            <h4 className="text-base font-semibold text-[var(--text-primary)]">
              {selectedNode.label}
            </h4>
            <p className="mt-0.5 text-xs font-mono text-[var(--text-muted)]">
              {selectedNode.sublabel}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedNode.summary}
            </p>

            {selectedNode.details.length > 0 && (
              <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-secondary)]">
                {selectedNode.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-5 border-t border-[var(--border)] pt-3">
            <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
              <FileCode2 className="h-3.5 w-3.5" />
              <span>Inspected Source Files</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedNode.files.map((f) => (
                <code
                  key={f}
                  className="rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[11px] font-mono text-[var(--text-primary)]"
                >
                  {f}
                </code>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
