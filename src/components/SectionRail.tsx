import { useEffect, useState } from "react";
import { sections } from "../content/sections";

interface SectionRailProps {
  activeId: string;
  onNavigate: (id: string) => void;
}

interface RailPosition {
  id: string;
  fraction: number;
}

const MIN_GAP = 0.09;

export function SectionRail({ activeId, onNavigate }: SectionRailProps) {
  const [positions, setPositions] = useState<RailPosition[]>([]);

  useEffect(() => {
    let frame = 0;

    const compute = () => {
      frame = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );

      const next = sections.map((section) => {
        const element = document.getElementById(section.id);
        const top = element
          ? element.getBoundingClientRect().top + window.scrollY
          : 0;
        return {
          id: section.id,
          fraction: Math.min(1, Math.max(0, top / maxScroll)),
        };
      });

      for (let index = 1; index < next.length; index += 1) {
        next[index].fraction = Math.max(
          next[index].fraction,
          next[index - 1].fraction + MIN_GAP,
        );
      }

      const overflow = Math.max(0, (next[next.length - 1]?.fraction ?? 0) - 1);
      if (overflow > 0) {
        for (const item of next)
          item.fraction = Math.max(0, item.fraction - overflow);
      }

      setPositions(next);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);

    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav aria-label="Sections" className="section-rail hidden lg:block">
      <div className="relative h-[80dvh]">
        {sections.map((section, index) => {
          const active = section.id === activeId;
          const fallback =
            sections.length > 1 ? index / (sections.length - 1) : 0;
          const position = positions.find((item) => item.id === section.id);
          const top = (position?.fraction ?? fallback) * 100;

          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="rail-tick"
              style={{ top: `${top}%` }}
              data-active={active}
              aria-current={active ? "location" : undefined}
              aria-label={`${section.index} — ${section.title}`}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(section.id);
              }}
            >
              <span className="rail-label" aria-hidden="true">
                <span className="rail-index">{section.index}</span>
                <span className="rail-title">{section.title}</span>
              </span>
              <span className="rail-dash" />
            </a>
          );
        })}
      </div>
    </nav>
  );
}
