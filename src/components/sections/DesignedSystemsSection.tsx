import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { featuredProjects } from '../../content/projects';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { SectionHeader } from '../SectionHeader';
import { ProjectArchive } from '../projects/ProjectArchive';
import { ProjectDetail } from '../projects/ProjectDetail';
import { ProjectStrip } from '../projects/ProjectStrip';

const PANEL_ID = 'project-panel';

function projectIdFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash) return null;
  const project = featuredProjects.find((item) => item.slug === hash);
  return project?.id ?? null;
}

export function DesignedSystemsSection() {
  const isMobile = useMediaQuery('(max-width: 44.999rem)');
  const [selectedId, setSelectedId] = useState<string>(
    () => projectIdFromHash() ?? featuredProjects[0]?.id ?? '',
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pendingAnchor = useRef<{ slug: string; viewportTop: number } | null>(null);

  const selected =
    featuredProjects.find((project) => project.id === selectedId) ?? featuredProjects[0];

  useEffect(() => {
    const onHashChange = () => {
      const id = projectIdFromHash();
      if (id) setSelectedId(id);
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const selectProject = (id: string) => {
    const project = featuredProjects.find((item) => item.id === id);
    if (!project) return;

    // On mobile, collapsing the open project above the next one shortens the
    // page and can throw the visitor far down the document. Pin the selected
    // strip to its current viewport position before applying the state change.
    if (isMobile && project.id !== selectedId) {
      const header = document.getElementById(`project-accordion-tab-${project.slug}`);
      if (header) {
        pendingAnchor.current = {
          slug: project.slug,
          viewportTop: header.getBoundingClientRect().top,
        };
      }
    }

    setSelectedId(project.id);
    history.replaceState(null, '', `#${project.slug}`);
  };

  useLayoutEffect(() => {
    const anchor = pendingAnchor.current;
    if (!anchor) return;

    pendingAnchor.current = null;
    const header = document.getElementById(`project-accordion-tab-${anchor.slug}`);
    if (!header) return;

    const delta = header.getBoundingClientRect().top - anchor.viewportTop;
    if (Math.abs(delta) > 1) window.scrollBy(0, delta);
  }, [selectedId]);

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const count = featuredProjects.length;
    if (count === 0) return;

    const currentIndex = Math.max(
      0,
      featuredProjects.findIndex((project) => project.id === selectedId),
    );

    let nextIndex = currentIndex;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % count;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    } else {
      return;
    }

    event.preventDefault();
    const project = featuredProjects[nextIndex];
    if (!project) return;

    selectProject(project.id);
    requestAnimationFrame(() => tabRefs.current[nextIndex]?.focus());
  };

  return (
    <section
      id="designed-systems"
      aria-labelledby="designed-systems-title"
      className="py-24 md:py-32"
    >
      <div className="shell">
        <SectionHeader
          id="designed-systems"
          index="02"
          title="Designed Systems"
          note="03 featured · archive"
          description="Three selected systems, with the problem, the approach, and the result."
        />

        <div className="mt-10 grid grid-cols-12 gap-6 md:mt-12">
          {isMobile ? (
            <div className="col-span-12 space-y-3">
              {featuredProjects.map((project) => {
                const expanded = project.id === selectedId;
                const panelId = `project-accordion-${project.slug}`;
                const headerId = `project-accordion-tab-${project.slug}`;

                return (
                  <div key={project.id}>
                    <h3>
                      <ProjectStrip
                        project={project}
                        selected={expanded}
                        onSelect={() => selectProject(project.id)}
                        mode="accordion"
                        id={headerId}
                        controls={panelId}
                      />
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={headerId}
                      hidden={!expanded}
                      className={expanded ? 'project-fade' : undefined}
                    >
                      {expanded ? <ProjectDetail project={project} variant="accordion" /> : null}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="project-workbench col-span-12 grid grid-cols-2 gap-6">
              <div
                role="tablist"
                aria-label="Featured systems"
                aria-orientation="vertical"
                className="strip-bay"
                onKeyDown={onTabKeyDown}
              >
                {featuredProjects.map((project, index) => (
                  <Fragment key={project.id}>
                    {index === 0 ? (
                      <span
                        className="strip-clip strip-clip--end strip-clip--top"
                        aria-hidden="true"
                      />
                    ) : (
                      <span className="strip-clip" aria-hidden="true" />
                    )}
                    <ProjectStrip
                      project={project}
                      selected={project.id === selectedId}
                      onSelect={() => selectProject(project.id)}
                      mode="tab"
                      id={`project-tab-${project.slug}`}
                      controls={PANEL_ID}
                      tabIndex={project.id === selectedId ? 0 : -1}
                      registerRef={(element) => {
                        tabRefs.current[index] = element;
                      }}
                    />
                  </Fragment>
                ))}
                <span
                  className="strip-clip strip-clip--end strip-clip--bottom"
                  aria-hidden="true"
                />
              </div>

              {selected ? (
                <div
                  role="tabpanel"
                  id={PANEL_ID}
                  aria-labelledby={`project-tab-${selected.slug}`}
                  className="h-full min-h-0"
                >
                  <div key={selected.id} className="project-fade h-full">
                    <ProjectDetail project={selected} />
                  </div>
                </div>
              ) : null}
            </div>
          )}

          <div className="col-span-12">
            <ProjectArchive />
          </div>
        </div>
      </div>
    </section>
  );
}
