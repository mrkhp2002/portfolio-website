interface ProjectVisualProps {
  projectId: string;
}

export function ProjectVisual({ projectId }: ProjectVisualProps) {
  if (projectId === 'internship-application-tracker') {
    return (
      <div className="w-full h-full bg-[#0B1120] p-5 sm:p-6 flex flex-col justify-end relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(rgba(148,163,184,0.35) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="absolute -right-8 -top-10 w-44 h-44 rounded-full bg-blue-500/20 blur-2xl" />
        <div className="relative z-10 grid grid-cols-3 gap-2.5 mt-9">
          {[
            { col: 'Applied', count: '14', tone: 'bg-slate-800/80 border-slate-700/80', accent: 'bg-slate-400' },
            { col: 'Interview', count: '05', tone: 'bg-blue-500/15 border-blue-400/35', accent: 'bg-blue-400' },
            { col: 'AI ATS', count: '94%', tone: 'bg-emerald-500/15 border-emerald-400/35', accent: 'bg-emerald-400' },
          ].map((item) => (
            <div
              key={item.col}
              className={`rounded-xl border ${item.tone} backdrop-blur-sm p-3 text-white`}
            >
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${item.accent}`} />
                <p className="font-mono text-[9px] uppercase tracking-wider text-slate-300">
                  {item.col}
                </p>
              </div>
              <p className="font-display text-2xl font-bold tabular-nums mt-1.5 leading-none">
                {item.count}
              </p>
              <div className="mt-2.5 space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-white/15" />
                <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === 'volleyreel') {
    const bars = [26, 44, 34, 72, 92, 52, 38, 86, 60, 30, 78, 96, 48, 36, 68, 42];
    return (
      <div className="w-full h-full bg-[#0B1120] p-5 sm:p-6 flex flex-col justify-end relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-indigo-500/20 blur-2xl" />
        <div className="relative z-10 rounded-xl border border-slate-700/80 bg-slate-900/80 backdrop-blur-sm p-4 mt-9">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-300">
              AI Audio Peak · Event Detection
            </span>
            <span className="font-mono text-[10px] text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 rounded-md">
              FastAPI + Librosa
            </span>
          </div>
          <div className="flex items-end gap-1.5 h-16">
            {bars.map((height, idx) => (
              <div
                key={idx}
                style={{ height: `${height}%` }}
                className={`flex-1 rounded-t-xs ${
                  height > 80
                    ? 'bg-gradient-to-t from-blue-500 to-indigo-400'
                    : 'bg-slate-600/70'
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
      <div className="w-full h-full bg-[#0B1120] p-5 sm:p-6 flex flex-col justify-end relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148,163,184,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.22) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="absolute -left-8 -bottom-10 w-44 h-44 rounded-full bg-blue-600/20 blur-2xl" />
        <div className="relative z-10 grid grid-cols-4 gap-2 mt-9">
          {[
            { step: '01', label: 'Writer', sub: 'Draft PRD', active: false },
            { step: '02', label: 'Design', sub: 'Assets', active: false },
            { step: '03', label: 'PR Lead', sub: 'RBAC OK', active: true },
            { step: '04', label: 'Redis', sub: 'Publish', active: true },
          ].map((node) => (
            <div
              key={node.step}
              className={`rounded-xl border p-2.5 text-white backdrop-blur-sm ${
                node.active
                  ? 'border-blue-400/40 bg-blue-500/15'
                  : 'border-slate-700/80 bg-slate-800/75'
              }`}
            >
              <span className="font-mono text-[9px] text-blue-300">{node.step}</span>
              <p className="text-xs font-semibold mt-0.5 truncate">{node.label}</p>
              <p className="font-mono text-[9px] text-slate-300 truncate">{node.sub}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#0B1120] p-5 sm:p-6 flex flex-col justify-end relative overflow-hidden">
      <div className="absolute right-0 top-0 w-48 h-48 rounded-full bg-blue-500/15 blur-2xl" />
      <div className="relative z-10 grid grid-cols-12 gap-2.5 mt-9">
        <div className="col-span-5 rounded-xl border border-blue-400/35 bg-blue-500/15 p-3 text-white">
          <p className="font-mono text-[9px] uppercase tracking-wider text-blue-200">
            SLA Compliance
          </p>
          <p className="font-display text-3xl font-bold tabular-nums mt-1 leading-none">
            96.4%
          </p>
          <p className="font-mono text-[9px] text-emerald-300 mt-1.5">
            IEEE Elevate
          </p>
        </div>
        <div className="col-span-7 rounded-xl border border-slate-700/80 bg-slate-900/80 p-3 text-white flex flex-col justify-between">
          <p className="font-mono text-[9px] uppercase tracking-wider text-slate-300 mb-2">
            ITSM Governance Suite
          </p>
          <div className="flex flex-wrap gap-1.5">
            {['Charter', 'Stakeholders', 'Process Map', 'KPIs'].map((tag) => (
              <span
                key={tag}
                className="font-mono text-[9px] px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-slate-200"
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
