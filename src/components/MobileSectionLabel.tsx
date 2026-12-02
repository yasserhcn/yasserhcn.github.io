import { useEffect, useState } from 'react';
import { sections } from '../content/sections';

export function MobileSectionLabel({ activeId }: { activeId: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 200);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const section = sections.find((item) => item.id === activeId);
  if (!section || !visible) return null;

  return (
    <div className="mobile-section-header lg:hidden" aria-hidden="true">
      <span className="mobile-section-label">
        {section.index} / {section.title}
      </span>
    </div>
  );
}
