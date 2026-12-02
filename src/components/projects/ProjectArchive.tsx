import { archiveProjects } from '../../content/projects';
import { ExternalIcon } from '../Icons';

export function ProjectArchive() {
  if (archiveProjects.length === 0) return null;

  return (
    <section className="mt-16 border-t border-line pt-6" aria-labelledby="project-archive-title">
      <div className="flex items-baseline justify-between gap-4">
        <h3
          id="project-archive-title"
          className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
        >
          Archive
        </h3>
        <span className="font-mono text-[10px] text-faint">
          {archiveProjects.length} entries
        </span>
      </div>

      <ul className="mt-4 border-t border-line/70">
        {archiveProjects.map((project) => (
          <li key={`${project.year}-${project.name}`} className="border-b border-line/70 py-3">
            <div className="flex items-baseline gap-4">
              <span className="w-12 shrink-0 font-mono text-[10px] text-faint">{project.year}</span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-[13px] leading-snug text-ink">{project.name}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
                    {project.status}
                  </span>
                </div>
                <p className="mt-0.5 text-[12px] leading-snug text-muted">{project.summary}</p>
              </div>

              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 text-faint transition-colors hover:text-accent"
                  aria-label={`${project.name} — opens in a new tab`}
                >
                  <ExternalIcon className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
