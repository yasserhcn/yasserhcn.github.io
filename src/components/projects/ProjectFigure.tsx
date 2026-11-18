import { useId } from 'react';
import type { DiagramFigure, DiagramVariant } from '../../content/types';
import { useElementWidth } from '../../hooks/useElementWidth';

type FigureMode = 'hero' | 'tile';

interface ProjectFigureProps {
  figure: DiagramFigure;
  mode?: FigureMode;
  className?: string;
}

function splitLabel(label: string, maxChars: number): string[] {
  if (label.length <= maxChars) return [label];

  const words = label.split(' ');
  if (words.length === 1) return [label];

  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }

  if (current) lines.push(current);
  return lines.slice(0, 3);
}

function Node({
  x,
  y,
  width,
  height,
  label,
  fontSize,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  fontSize: number;
}) {
  const lines = splitLabel(label, Math.max(8, Math.floor(width / (fontSize * 0.62))));
  const lineHeight = fontSize + 2;
  const firstLineY = y + height / 2 - ((lines.length - 1) * lineHeight) / 2 + fontSize * 0.34;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill="var(--color-surface)"
        stroke="var(--color-line)"
        strokeWidth="1"
      />
      <text
        x={x + width / 2}
        y={firstLineY}
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize={fontSize}
        fill="var(--color-muted)"
      >
        {lines.map((line, index) => (
          <tspan key={`${line}-${index}`} x={x + width / 2} dy={index === 0 ? 0 : lineHeight}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

function PipelineFigure({
  labels,
  width,
  height,
  compact,
}: {
  labels: string[];
  width: number;
  height: number;
  compact: boolean;
}) {
  const count = Math.max(labels.length, 1);

  if (compact) {
    const boxHeight = 42;
    const gap = 20;
    const fontSize = 12;
    const total = count * boxHeight + (count - 1) * gap;
    const startY = Math.max(8, (height - total) / 2);
    const margin = width * 0.07;
    const boxWidth = width - margin * 2;

    return (
      <g>
        {labels.map((label, index) => {
          const y = startY + index * (boxHeight + gap);
          return (
            <g key={`${label}-${index}`}>
              <Node
                x={margin}
                y={y}
                width={boxWidth}
                height={boxHeight}
                label={label}
                fontSize={fontSize}
              />
              {index < labels.length - 1 ? (
                <g stroke="var(--color-line)" strokeWidth="1">
                  <line
                    x1={width / 2}
                    y1={y + boxHeight}
                    x2={width / 2}
                    y2={y + boxHeight + gap}
                  />
                  <path d={`M${width / 2 - 3} ${y + boxHeight + gap - 4}L${width / 2} ${y + boxHeight + gap}L${width / 2 + 3} ${y + boxHeight + gap - 4}`} fill="none" />
                </g>
              ) : null}
            </g>
          );
        })}
      </g>
    );
  }

  const margin = width * 0.06;
  const gap = width * 0.028;
  const boxWidth = (width - margin * 2 - gap * (count - 1)) / count;
  const boxHeight = 52;
  const y = height / 2 - boxHeight / 2;
  const fontSize = 11;

  return (
    <g>
      {labels.map((label, index) => {
        const x = margin + index * (boxWidth + gap);
        return (
          <g key={`${label}-${index}`}>
            {index < labels.length - 1 ? (
              <line
                x1={x + boxWidth}
                y1={y + boxHeight / 2}
                x2={x + boxWidth + gap}
                y2={y + boxHeight / 2}
                stroke="var(--color-line)"
                strokeWidth="1"
              />
            ) : null}
            <Node
              x={x}
              y={y}
              width={boxWidth}
              height={boxHeight}
              label={label}
              fontSize={fontSize}
            />
          </g>
        );
      })}
    </g>
  );
}

function LayersFigure({
  labels,
  width,
  height,
  compact,
}: {
  labels: string[];
  width: number;
  height: number;
  compact: boolean;
}) {
  const marginX = width * (compact ? 0.05 : 0.1);
  const count = Math.max(labels.length, 1);
  const gap = compact ? 10 : height * 0.035;
  const bandHeight = compact
    ? 42
    : Math.min(48, (height * 0.62 - gap * (count - 1)) / count);
  const totalHeight = bandHeight * count + gap * (count - 1);
  const startY = height / 2 - totalHeight / 2;
  const busX = width - marginX + 10;
  const fontSize = compact ? 12 : 11;

  return (
    <g>
      <line
        x1={busX}
        y1={startY + bandHeight / 2}
        x2={busX}
        y2={startY + totalHeight - bandHeight / 2}
        stroke="var(--color-line)"
        strokeWidth="1"
      />
      {labels.map((label, index) => {
        const y = startY + index * (bandHeight + gap);
        return (
          <g key={`${label}-${index}`}>
            <rect
              x={marginX}
              y={y}
              width={width - marginX * 2 - 18}
              height={bandHeight}
              fill="var(--color-surface)"
              stroke="var(--color-line)"
              strokeWidth="1"
            />
            <text
              x={marginX + 14}
              y={y + bandHeight / 2 + fontSize * 0.34}
              fontFamily="var(--font-mono)"
              fontSize={fontSize}
              fill="var(--color-muted)"
            >
              {label}
            </text>
            <line
              x1={width - marginX - 18}
              y1={y + bandHeight / 2}
              x2={busX}
              y2={y + bandHeight / 2}
              stroke="var(--color-line)"
              strokeWidth="1"
            />
            <circle cx={busX} cy={y + bandHeight / 2} r="2" fill="var(--color-faint)" />
          </g>
        );
      })}
    </g>
  );
}

function TopologyFigure({
  labels,
  width,
  height,
  compact,
}: {
  labels: string[];
  width: number;
  height: number;
  compact: boolean;
}) {
  const fontSize = 10;
  const nodeWidth = width * (compact ? 0.3 : 0.24);
  const nodeHeight = compact ? 44 : 42;
  const centerX = width / 2;
  const centerY = height / 2;
  const hubWidth = width * (compact ? 0.34 : 0.26);
  const hubHeight = compact ? 46 : 50;

  const satellites = [
    { x: centerX - nodeWidth / 2, y: height * 0.14 },
    { x: width * 0.1, y: centerY - nodeHeight / 2 },
    { x: width * 0.9 - nodeWidth, y: centerY - nodeHeight / 2 },
    { x: centerX - nodeWidth / 2, y: height * 0.86 - nodeHeight },
  ];

  const hub = {
    x: centerX - hubWidth / 2,
    y: centerY - hubHeight / 2,
    width: hubWidth,
    height: hubHeight,
  };

  const connections = labels.slice(1).map((_, index) => {
    const satellite = satellites[index];
    if (!satellite) return null;

    if (index === 0) {
      return (
        <line
          key={`connection-${index}`}
          x1={centerX}
          y1={hub.y}
          x2={centerX}
          y2={satellite.y + nodeHeight}
          stroke="var(--color-line)"
          strokeWidth="1"
        />
      );
    }

    if (index === 3) {
      return (
        <line
          key={`connection-${index}`}
          x1={centerX}
          y1={hub.y + hub.height}
          x2={centerX}
          y2={satellite.y}
          stroke="var(--color-line)"
          strokeWidth="1"
        />
      );
    }

    const leftSide = index === 1;
    return (
      <line
        key={`connection-${index}`}
        x1={leftSide ? hub.x : hub.x + hub.width}
        y1={centerY}
        x2={leftSide ? satellite.x + nodeWidth : satellite.x}
        y2={centerY}
        stroke="var(--color-line)"
        strokeWidth="1"
      />
    );
  });

  return (
    <g>
      {connections}
      <Node
        x={hub.x}
        y={hub.y}
        width={hub.width}
        height={hub.height}
        label={labels[0] ?? 'Core'}
        fontSize={fontSize + 1}
      />
      {labels.slice(1, 4).map((label, index) => {
        const satellite = satellites[index];
        if (!satellite) return null;
        return (
          <Node
            key={`${label}-${index}`}
            x={satellite.x}
            y={satellite.y}
            width={nodeWidth}
            height={nodeHeight}
            label={label}
            fontSize={fontSize}
          />
        );
      })}
    </g>
  );
}

function LoopFigure({
  labels,
  width,
  height,
  compact,
}: {
  labels: string[];
  width: number;
  height: number;
  compact: boolean;
}) {
  const fontSize = 10;
  const nodeWidth = width * (compact ? 0.28 : 0.22);
  const nodeHeight = compact ? 44 : 42;
  const left = width * 0.14;
  const right = width * 0.86;
  const top = height * 0.2;
  const bottom = height * 0.8;
  const centerX = width / 2;
  const centerY = height / 2;

  const positions = [
    { x: centerX - nodeWidth / 2, y: top - nodeHeight / 2 },
    { x: right - nodeWidth / 2, y: centerY - nodeHeight / 2 },
    { x: centerX - nodeWidth / 2, y: bottom - nodeHeight / 2 },
    { x: left - nodeWidth / 2, y: centerY - nodeHeight / 2 },
  ];

  return (
    <g>
      <rect
        x={left}
        y={top}
        width={right - left}
        height={bottom - top}
        fill="none"
        stroke="var(--color-line)"
        strokeWidth="1"
      />
      {labels.slice(0, 4).map((label, index) => {
        const position = positions[index];
        if (!position) return null;
        return (
          <Node
            key={`${label}-${index}`}
            x={position.x}
            y={position.y}
            width={nodeWidth}
            height={nodeHeight}
            label={label}
            fontSize={fontSize}
          />
        );
      })}
    </g>
  );
}

function MatrixFigure({
  labels,
  width,
  height,
  compact,
}: {
  labels: string[];
  width: number;
  height: number;
  compact: boolean;
}) {
  const fontSize = 11;
  const margin = width * (compact ? 0.06 : 0.1);
  const gap = width * 0.035;
  const boxWidth = (width - margin * 2 - gap) / 2;
  const boxHeight = (height * 0.56 - gap) / 2;
  const startY = height / 2 - (boxHeight * 2 + gap) / 2;

  return (
    <g>
      {labels.slice(0, 4).map((label, index) => {
        const column = index % 2;
        const row = Math.floor(index / 2);
        return (
          <Node
            key={`${label}-${index}`}
            x={margin + column * (boxWidth + gap)}
            y={startY + row * (boxHeight + gap)}
            width={boxWidth}
            height={boxHeight}
            label={label}
            fontSize={fontSize}
          />
        );
      })}
    </g>
  );
}

function compactHeight(variant: DiagramVariant, labelCount: number): number {
  switch (variant) {
    case 'pipeline':
      return Math.max(280, labelCount * 62 + 20);
    case 'layers':
      return 260;
    case 'topology':
    case 'loop':
      return 280;
    case 'matrix':
    default:
      return 260;
  }
}

function fullHeight(variant: DiagramVariant): number {
  switch (variant) {
    case 'pipeline':
      return 220;
    case 'layers':
    case 'matrix':
      return 320;
    case 'topology':
    case 'loop':
    default:
      return 360;
  }
}

export function ProjectFigure({ figure, mode = 'hero', className = '' }: ProjectFigureProps) {
  const rawId = useId();
  const patternId = `figure-grid-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const fallbackWidth = mode === 'hero' ? 640 : 480;
  const [figureRef, measuredWidth] = useElementWidth<HTMLElement>(fallbackWidth);
  const width = measuredWidth > 0 ? measuredWidth : fallbackWidth;
  const compact = width < 460;
  const height = compact
    ? compactHeight(figure.variant, figure.labels.length)
    : fullHeight(figure.variant);

  const content = (() => {
    switch (figure.variant) {
      case 'layers':
        return (
          <LayersFigure
            labels={figure.labels}
            width={width}
            height={height}
            compact={compact}
          />
        );
      case 'topology':
        return (
          <TopologyFigure
            labels={figure.labels}
            width={width}
            height={height}
            compact={compact}
          />
        );
      case 'loop':
        return (
          <LoopFigure labels={figure.labels} width={width} height={height} compact={compact} />
        );
      case 'matrix':
        return (
          <MatrixFigure labels={figure.labels} width={width} height={height} compact={compact} />
        );
      case 'pipeline':
      default:
        return (
          <PipelineFigure
            labels={figure.labels}
            width={width}
            height={height}
            compact={compact}
          />
        );
    }
  })();

  return (
    <figure ref={figureRef} className={className}>
      <div className="border border-line bg-bg">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={figure.alt}
          className="block h-auto w-full"
        >
          <defs>
            <pattern id={patternId} width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M20 0H0V20"
                fill="none"
                stroke="var(--color-line)"
                strokeOpacity="0.35"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect x="0" y="0" width={width} height={height} fill="var(--color-bg)" />
          <rect x="0" y="0" width={width} height={height} fill={`url(#${patternId})`} />
          {content}
        </svg>
      </div>
      <figcaption className="mt-2 font-mono text-[11px] leading-relaxed text-faint">
        {figure.caption}
      </figcaption>
    </figure>
  );
}
