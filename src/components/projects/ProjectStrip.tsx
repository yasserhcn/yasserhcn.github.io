import type { Project } from "../../content/types";
import { ExternalIcon } from "../Icons";

interface ProjectStripProps {
  project: Project;
  selected: boolean;
  onSelect: () => void;
  mode: "tab" | "accordion";
  id?: string;
  controls?: string;
  tabIndex?: number;
  registerRef?: (element: HTMLButtonElement | null) => void;
}

export function ProjectStrip({
  project,
  selected,
  onSelect,
  mode,
  id,
  controls,
  tabIndex,
  registerRef,
}: ProjectStripProps) {
  const hasPublicLink = project.links.length > 0;
  const tone = project.status.toLowerCase().replace(" ", "-");

  return (
    <button
      type="button"
      ref={registerRef}
      id={id}
      className={mode === "tab" ? "strip strip--tab" : "strip"}
      data-selected={selected}
      data-status={tone}
      onClick={onSelect}
      role={mode === "tab" ? "tab" : undefined}
      aria-selected={mode === "tab" ? selected : undefined}
      aria-expanded={mode === "accordion" ? selected : undefined}
      aria-controls={controls}
      tabIndex={tabIndex}
    >
      {mode === "tab" ? (
        <span className="strip-fields">
          <span className="strip-row strip-row--top">
            <span className="strip-cell strip-cell--id">
              <span className="strip-id">{project.id}</span>
            </span>
            <span className="strip-cell strip-cell--name">
              <span className="strip-name">{project.name}</span>
            </span>
            <span className="strip-cell strip-cell--open" aria-hidden="true">
              {hasPublicLink ? (
                <ExternalIcon className="h-3.5 w-3.5 shrink-0 text-faint" />
              ) : null}
            </span>
          </span>

          <span className="strip-rule" aria-hidden="true" />

          <span className="strip-row strip-row--bottom">
            <span className="strip-cell strip-cell--status">
              <span className="strip-status">{project.status}</span>
            </span>
            <span className="strip-cell strip-cell--stack">
              <span className="strip-stack" title={project.stack.join(" / ")}>
                {project.stack.join(" / ")}
              </span>
            </span>
            <span className="strip-cell strip-cell--year">
              <span className="strip-year">{project.year}</span>
            </span>
          </span>
        </span>
      ) : (
        <>
          <span className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
            <span>{project.id}</span>
            <span>{project.year}</span>
          </span>

          <span className="mt-4 flex items-start justify-between gap-4">
            <span className="text-[18px] font-medium leading-tight tracking-[-0.01em] text-ink">
              {project.name}
            </span>
            {hasPublicLink ? (
              <ExternalIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-faint" />
            ) : null}
          </span>

          <span className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="tag">{project.status}</span>
            <span className="font-mono text-[10px] text-faint">
              {project.stack.join(" · ")}
            </span>
          </span>
        </>
      )}
    </button>
  );
}
