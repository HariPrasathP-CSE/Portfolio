import { Database, Globe, Server, User } from 'lucide-react';

const nodeIconMap = {
  user: User,
  frontend: Globe,
  backend: Server,
  database: Database,
};

function HorizontalArrow() {
  return (
    <svg
      className="hidden h-6 w-7 shrink-0 text-accent md:block lg:w-10"
      viewBox="0 0 40 24"
      fill="none"
      aria-hidden="true"
    >
      <line
        x1="2"
        y1="12"
        x2="32"
        y2="12"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeDasharray="3 3"
      />
      <path
        d="M28 7L35 12L28 17"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VerticalArrow() {
  return (
    <svg
      className="h-7 w-6 shrink-0 text-accent md:hidden"
      viewBox="0 0 24 28"
      fill="none"
      aria-hidden="true"
    >
      <line
        x1="12"
        y1="2"
        x2="12"
        y2="21"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeDasharray="3 3"
      />
      <path
        d="M7 17L12 24L17 17"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ArchitectureDiagram({ nodes = [] }) {
  if (!nodes.length) return null;

  return (
    <div
      className="rounded-xl border border-border bg-canvas/80 p-4 sm:p-5"
      role="region"
      aria-label="Cloud deployment architecture flow"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="font-mono text-xs uppercase tracking-wider text-accent">
          Cloud Architecture Flow
        </span>
        <span className="font-mono text-[11px] text-ink-subtle">request → persistence</span>
      </div>

      <div className="flex flex-col items-center justify-between gap-1.5 md:flex-row md:gap-2">
        {nodes.map((node, index) => {
          const Icon = nodeIconMap[node.id] || Server;
          const isLast = index === nodes.length - 1;

          return (
            <div
              key={node.id || node.label}
              className="flex w-full flex-col items-center md:w-auto md:flex-1 md:flex-row"
            >
              <div className="flex w-full flex-col items-center rounded-lg border border-border-strong/70 bg-surface px-3 py-3 text-center transition-colors hover:border-accent/50 md:flex-1">
                <span className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="font-display text-xs font-semibold text-ink sm:text-sm">
                  {node.label}
                </p>
                {node.detail && (
                  <p className="mt-0.5 font-mono text-[11px] text-ink-subtle">{node.detail}</p>
                )}
              </div>

              {!isLast && (
                <div className="flex items-center justify-center md:px-1">
                  <VerticalArrow />
                  <HorizontalArrow />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
