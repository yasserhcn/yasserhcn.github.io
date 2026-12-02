import type { Project } from "../../content/types";
import { useSeat } from "../../hooks/useSeat";
import { ExternalIcon } from "../Icons";
import { FigureGrid } from "./FigureGrid";
import { ProjectFigure } from "./ProjectFigure";

export function ProjectDetail({
  project,
  variant = "panel",
}: {
  project: Project;
  variant?: "panel" | "accordion";
}) {
  const seatRef = useSeat<HTMLElement>();
  const heroFigure = project.figures[0];
  const gridFigures = project.figures.slice(1);

  return (
    <article
      ref={seatRef}
      tabIndex={variant === "panel" ? 0 : undefined}
      className={
        variant === "panel"
          ? "project-scroll seat h-full border border-line p-5 focus:outline-none lg:p-6"
          : "seat p-4 md:p-5"
      }
    >
      <header>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.1em]">
          <span className="text-accent">{project.id}</span>
          <span className="text-faint">
            {project.status} · {project.year}
          </span>
        </div>

        <h3 className="mt-3 text-[1.45rem] font-medium leading-tight tracking-[-0.02em] text-ink">
          {project.name}
        </h3>

        <p className="mt-3 max-w-[58ch] text-[14px] leading-relaxed text-muted">
          {project.purpose}
        </p>

        {project.role ? (
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-faint">
            Role - {project.role}
          </p>
        ) : null}
      </header>

      {heroFigure ? (
        <ProjectFigure figure={heroFigure} mode="hero" className="mt-6" />
      ) : null}

      <section
        className="mt-6 border-t border-line pt-4"
        aria-labelledby={`${project.slug}-goals`}
      >
        <h4
          id={`${project.slug}-goals`}
          className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint"
        >
          Goals
        </h4>
        <ul className="mt-3 space-y-2">
          {project.goals.map((goal, index) => (
            <li
              key={`${project.slug}-goal-${index}`}
              className="flex gap-3 text-[13px] leading-snug text-muted"
            >
              <span
                className="mt-[7px] h-1 w-1 shrink-0 bg-accent"
                aria-hidden="true"
              />
              <span>{goal}</span>
            </li>
          ))}
        </ul>
      </section>

      <FigureGrid figures={gridFigures} />

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {project.decisions.map((decision) => (
          <section key={decision.label} className="border-t border-line pt-3">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
              {decision.label}
            </h4>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">
              {decision.text}
            </p>
          </section>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span
            key={item}
            className="border border-line px-2 py-1 font-mono text-[10px] text-muted"
          >
            {item}
          </span>
        ))}
      </div>

      {project.links.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="link inline-flex items-center gap-1.5 font-mono text-[11px]"
            >
              {link.label}
              <ExternalIcon className="h-3 w-3 shrink-0 text-faint" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
      ) : null}
    </article>
  );
}
