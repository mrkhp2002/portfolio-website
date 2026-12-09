interface ProjectVisualProps {
  projectId: string;
}

export function ProjectVisual({ projectId }: ProjectVisualProps) {
  if (projectId === 'internship-application-tracker') {
    return (
      <div className="w-full h-full bg-[#152238] p-5 sm:p-6 flex flex-col justify-end relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(rgba(250,248,244,0.45) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="relative z-10 grid grid-cols-3 gap-2.5 mt-8">
          {[
            { col: 'Applied', count: '14', tone: 'bg-paper/12 border-paper/15' },
            { col: 'Interview', count: '05', tone: 'bg-amber-warm/25 border-amber-warm/40' },
            { col: 'ATS 94%', count: 'AI', tone: 'bg-paper/15 border-paper/25' },
          ].map((item) => (
            <div
              key={item.col}
              className={`rounded-xl border ${item.tone} backdrop-blur-xs p-3 text-paper`}
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-paper/70">
                {item.col}
              </p>
              <p className="font-serif text-2xl mt-1 leading-none">{item.count}</p>
              <div className="mt-2.5 space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-paper/20" />
                <div className="h-1.5 w-2/3 rounded-full bg-paper/15" />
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
      <div className="w-full h-full bg-[#181C24] p-5 sm:p-6 flex flex-col justify-end relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-amber-warm/20 blur-2xl" />
        <div className="relative z-10 rounded-xl border border-paper/12 bg-paper/5 p-4 mt-8">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-paper/70">
              Audio Event Peak · Whistle Detection
            </span>
            <span className="font-mono text-[10px] text-amber-soft bg-amber-warm/30 px-2 py-0.5 rounded-full">
              98.2% Sync
            </span>
          </div>
          <div className="flex items-end gap-1.5 h-16">
            {bars.map((height, idx) => (
              <div
                key={idx}
                style={{ height: `${height}%` }}
                className={`flex-1 rounded-t-sm ${
                  height > 80 ? 'bg-amber-warm' : 'bg-paper/35'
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
      <div className="w-full h-full bg-[#211E1A] p-5 sm:p-6 flex flex-col justify-end relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(250,248,244,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(250,248,244,0.2) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />
        <div className="relative z-10 flex items-center justify-between gap-2 mt-8">
          {[
            { step: '01', label: 'Writer', sub: 'Draft PRD' },
            { step: '02', label: 'Designer', sub: 'Assets' },
            { step: '03', label: 'PR Lead', sub: 'Approve' },
            { step: '04', label: 'Queue', sub: 'Redis Auto' },
          ].map((node) => (
            <div
              key={node.step}
              className="flex-1 rounded-xl border border-paper/15 bg-paper/8 p-2.5 text-paper"
            >
              <span className="font-mono text-[9px] text-amber-soft">{node.step}</span>
              <p className="text-xs font-semibold mt-0.5 truncate">{node.label}</p>
              <p className="font-mono text-[9px] text-paper/65 truncate">{node.sub}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#1C2A3A] p-5 sm:p-6 flex flex-col justify-end relative overflow-hidden">
      <div className="relative z-10 grid grid-cols-12 gap-2.5 mt-8">
        <div className="col-span-5 rounded-xl border border-paper/15 bg-paper/10 p-3 text-paper">
          <p className="font-mono text-[9px] uppercase tracking-wider text-paper/70">
            SLA Compliance
          </p>
          <p className="font-serif text-3xl mt-1 leading-none">96.4%</p>
          <p className="font-mono text-[9px] text-amber-soft mt-1.5">IEEE Elevate</p>
        </div>
        <div className="col-span-7 rounded-xl border border-paper/15 bg-paper/8 p-3 text-paper flex flex-col justify-between">
          <p className="font-mono text-[9px] uppercase tracking-wider text-paper/70 mb-2">
            ITSM Governance Artifacts
          </p>
          <div className="flex flex-wrap gap-1.5">
            {['Charter', 'Stakeholders', 'Process Map', 'KPIs'].map((tag) => (
              <span
                key={tag}
                className="font-mono text-[9px] px-2 py-0.5 rounded bg-paper/12 text-paper/90"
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
