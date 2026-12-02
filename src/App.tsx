import { useEffect } from 'react';
import { DevFabricPanelGate } from './components/DevFabricPanel';
import { FabricBackground } from './components/FabricBackground';
import { MobileSectionLabel } from './components/MobileSectionLabel';
import { SectionRail } from './components/SectionRail';
import { CapabilityMapSection } from './components/sections/CapabilityMapSection';
import { ContactSection } from './components/sections/ContactSection';
import { DesignedSystemsSection } from './components/sections/DesignedSystemsSection';
import { IndexSection } from './components/sections/IndexSection';
import { ServiceRecordSection } from './components/sections/ServiceRecordSection';
import { sectionIds } from './content/sections';
import { featuredProjects } from './content/projects';
import { useActiveSection } from './hooks/useActiveSection';
import { useSmoothScroll } from './hooks/useSmoothScroll';

export default function App() {
  const activeId = useActiveSection(sectionIds);
  const scrollToSection = useSmoothScroll();

  useEffect(() => {
    const rawHash = window.location.hash.replace(/^#/, '');
    if (!rawHash) return;

    const isProjectHash = featuredProjects.some((project) => project.slug === rawHash);
    const targetId = document.getElementById(rawHash)
      ? rawHash
      : isProjectHash
        ? 'designed-systems'
        : null;

    if (!targetId) return;

    const scrollToTarget = () => {
      const target = document.getElementById(targetId);
      if (!target) return;
      const top = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, Math.max(0, top - 16));
    };

    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(scrollToTarget);
    });
    const timer = window.setTimeout(scrollToTarget, 140);
    const onLoad = () => scrollToTarget();

    window.addEventListener('load', onLoad, { once: true });
    void document.fonts?.ready.then(scrollToTarget);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  return (
    <>
      <FabricBackground />
      <div className="content-scrim" aria-hidden="true" />

      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <SectionRail activeId={activeId} onNavigate={scrollToSection} />
      <MobileSectionLabel activeId={activeId} />

      <main id="main" tabIndex={-1} className="relative z-10 focus:outline-none">
        <IndexSection />
        <DesignedSystemsSection />
        <ServiceRecordSection />
        <CapabilityMapSection />
        <ContactSection />
      </main>

      <DevFabricPanelGate />
    </>
  );
}
