import type { DiagramFigure } from '../../content/types';
import { ProjectFigure } from './ProjectFigure';

export function FigureGrid({ figures }: { figures: DiagramFigure[] }) {
  if (figures.length === 0) return null;

  return (
    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
      {figures.map((figure) => (
        <ProjectFigure key={figure.id} figure={figure} mode="tile" />
      ))}
    </div>
  );
}
