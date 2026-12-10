interface ProjectVisualProps {
  projectId: string;
  previewImage?: string;
  title?: string;
}

export function ProjectVisual({
  projectId,
  previewImage,
  title,
}: ProjectVisualProps) {
  if (previewImage) {
    const positionClass =
      projectId === 'volleyreel' ? 'object-left-top' : 'object-top';
    return (
      <div className="w-full h-full theme-visual-canvas px-4 pt-13 pb-0 flex flex-col justify-end relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'radial-gradient(rgba(var(--t-accent-rgb), 0.14) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="relative z-10 w-full h-full rounded-t-xl overflow-hidden bg-white border border-b-0 border-zinc-200/90 shadow-[0_-4px_24px_-6px_rgba(24,24,27,0.12)] transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <img
            src={previewImage}
            alt={title ? `${title} live preview` : 'Project live preview'}
            loading="lazy"
            className={`w-full h-full object-cover ${positionClass}`}
          />
        </div>
      </div>
    );
  }
  if (projectId === 'internship-application-tracker') {
    return (
      <div className="w-full h-full theme-visual-canvas p-5 sm:p-6 flex flex-col justify-end relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'radial-gradient(rgba(var(--t-accent-rgb), 0.16) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="absolute -right-8 -top-10 w-44 h-44 rounded-full theme-orb-1 blur-2xl" />
        <div className="absolute -left-10 bottom-0 w-36 h-36 rounded-full theme-orb-2 blur-2xl" />
        <div className="relative z-10 grid grid-cols-3 gap-2.5 mt-9">
          {[
            { col: 'Applied', count: '14', accent: 'bg-slate-400', numClass: 'text-ink' },
            { col: 'Interview', count: '05', accent: 'bg-navy', numClass: 'text-navy' },
            { col: 'AI ATS', count: '94%', accent: 'bg-emerald-500', numClass: 'text-emerald-600' },
          ].map((item) => (
            <div
              key={item.col}
              className="rounded-xl bg-white/82 backdrop-blur-md border border-white/95 ring-1 ring-slate-200/70 shadow-xs p-3"
            >
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${item.accent}`} />
                <p className="font-mono text-[9px] uppercase tracking-wider text-ink-muted font-medium">
                  {item.col}
                </p>
              </div>
              <p
                className={`font-display text-2xl font-bold tabular-nums mt-1.5 leading-none ${item.numClass}`}
              >
                {item.count}
              </p>
              <div className="mt-2.5 space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-slate-200/90" />
                <div className="h-1.5 w-2/3 rounded-full bg-amber-soft" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === 'it-help-desk') {
    return (
      <div className="w-full h-full theme-visual-canvas p-5 sm:p-6 flex flex-col justify-end relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'radial-gradient(rgba(var(--t-accent-rgb), 0.14) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="absolute -right-8 -top-10 w-44 h-44 rounded-full theme-orb-1 blur-2xl" />
        <div className="absolute -left-10 bottom-0 w-36 h-36 rounded-full theme-orb-2 blur-2xl" />

        <div className="relative z-10 space-y-2 mt-9">
          {/* Active ticket workflow card */}
          <div className="rounded-xl bg-white/88 backdrop-blur-md border border-white ring-1 ring-slate-200/75 shadow-xs p-3">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-mono text-[9px] uppercase tracking-wider text-ink-muted font-semibold truncate">
                #HD-104 · VPN Drops in Meetings
              </span>
              <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-rose-50 border border-rose-200/80 text-rose-700 font-semibold shrink-0">
                HIGH · 4h SLA
              </span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[9px]">
              <span className="px-2 py-0.5 rounded-md bg-stone-warm text-ink-muted">
                Open
              </span>
              <span className="text-ink-muted">→</span>
              <span className="px-2 py-0.5 rounded-md bg-navy text-white font-semibold">
                In Progress
              </span>
              <span className="text-ink-muted">→</span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200/70 text-emerald-700 font-medium">
                Resolved
              </span>
            </div>
          </div>

          {/* Live queue metrics strip */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Active', val: '08', tone: 'text-ink' },
              { label: 'Overdue', val: '01', tone: 'text-rose-600' },
              { label: 'Avg Res', val: '2.4h', tone: 'text-emerald-600' },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-lg bg-white/82 backdrop-blur-md border border-white ring-1 ring-slate-200/70 px-2.5 py-1.5 flex items-baseline justify-between gap-1"
              >
                <span className="font-mono text-[8.5px] uppercase tracking-wider text-ink-muted">
                  {m.label}
                </span>
                <span className={`font-display text-sm font-bold tabular-nums ${m.tone}`}>
                  {m.val}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'volleyreel') {
    const bars = [26, 44, 34, 72, 92, 52, 38, 86, 60, 30, 78, 96, 48, 36, 68, 42];
    return (
      <div className="w-full h-full theme-visual-canvas p-5 sm:p-6 flex flex-col justify-end relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full theme-orb-2 blur-2xl" />
        <div className="absolute -left-8 bottom-0 w-40 h-40 rounded-full theme-orb-1 blur-2xl" />
        <div className="relative z-10 rounded-xl bg-white/84 backdrop-blur-md border border-white/95 ring-1 ring-slate-200/70 shadow-xs p-4 mt-9">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-secondary font-semibold">
              AI Audio Peak · Event Detection
            </span>
            <span className="font-mono text-[10px] text-navy bg-amber-soft border border-navy/15 px-2 py-0.5 rounded-md font-medium">
              FastAPI + Librosa
            </span>
          </div>
          <div className="flex items-end gap-1.5 h-16">
            {bars.map((height, idx) => (
              <div
                key={idx}
                style={{ height: `${height}%` }}
                className={`flex-1 rounded-t-sm ${
                  height > 80 ? 'theme-gradient-bar-v' : 'bg-navy/20'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'social-media-hub') {
    return (
      <div className="w-full h-full theme-visual-canvas p-5 sm:p-6 flex flex-col justify-end relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(var(--t-accent-rgb), 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(var(--t-accent-rgb), 0.07) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="absolute -left-8 -bottom-10 w-44 h-44 rounded-full theme-orb-1 blur-2xl" />
        <div className="relative z-10 grid grid-cols-4 gap-2 mt-9">
          {[
            { step: '01', label: 'Writer', sub: 'Draft PRD', active: false },
            { step: '02', label: 'Design', sub: 'Assets', active: false },
            { step: '03', label: 'PR Lead', sub: 'RBAC OK', active: true },
            { step: '04', label: 'Redis', sub: 'Publish', active: true },
          ].map((node) => (
            <div
              key={node.step}
              className={`rounded-xl p-2.5 backdrop-blur-md border shadow-xs ${
                node.active
                  ? 'bg-amber-soft/95 border-white ring-1 ring-navy/25'
                  : 'bg-white/82 border-white ring-1 ring-slate-200/70'
              }`}
            >
              <span className="font-mono text-[9px] text-navy font-semibold">
                {node.step}
              </span>
              <p className="text-xs font-semibold text-ink mt-0.5 truncate">
                {node.label}
              </p>
              <p className="font-mono text-[9px] text-ink-muted truncate">
                {node.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full theme-visual-canvas p-5 sm:p-6 flex flex-col justify-end relative overflow-hidden">
      <div className="absolute right-0 top-0 w-48 h-48 rounded-full theme-orb-1 blur-2xl" />
      <div className="relative z-10 grid grid-cols-12 gap-2.5 mt-9">
        <div className="col-span-5 rounded-xl bg-white/85 backdrop-blur-md border border-white ring-1 ring-navy/20 shadow-xs p-3">
          <p className="font-mono text-[9px] uppercase tracking-wider text-ink-muted font-medium">
            SLA Compliance
          </p>
          <p className="font-display text-3xl font-bold tabular-nums text-navy mt-1 leading-none">
            96.4%
          </p>
          <p className="font-mono text-[9px] text-emerald-600 font-semibold mt-1.5">
            IEEE Elevate
          </p>
        </div>
        <div className="col-span-7 rounded-xl bg-white/82 backdrop-blur-md border border-white ring-1 ring-slate-200/70 shadow-xs p-3 flex flex-col justify-between">
          <p className="font-mono text-[9px] uppercase tracking-wider text-ink-muted font-medium mb-2">
            ITSM Governance Suite
          </p>
          <div className="flex flex-wrap gap-1.5">
            {['Charter', 'Stakeholders', 'Process Map', 'KPIs'].map((tag) => (
              <span
                key={tag}
                className="font-mono text-[9px] px-2 py-0.5 rounded-md bg-amber-soft border border-navy/15 text-ink-secondary font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
