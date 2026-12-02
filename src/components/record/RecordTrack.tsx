import { recordTracks } from '../../content/record';
import type { RecordEntry, RecordTrackId } from '../../content/types';
import { axisYears } from './axis';

interface RecordTrackProps {
  trackId: RecordTrackId;
  entries: RecordEntry[];
  minYear: number;
  maxYear: number;
  yearHeight: number;
  showAxis?: boolean;
  showLabel?: boolean;
}

interface Segment {
  start: number;
  end: number;
}

function mergeSegments(entries: RecordEntry[], maxYear: number): Segment[] {
  const sorted = [...entries].sort((a, b) => a.start - b.start);
  const segments: Segment[] = [];

  for (const entry of sorted) {
    const start = entry.start;
    const end = entry.end ?? maxYear;
    const last = segments[segments.length - 1];

    if (last && start <= last.end + 0.001) {
      last.end = Math.max(last.end, end);
    } else {
      segments.push({ start, end });
    }
  }

  return segments;
}

export function RecordTrack({
  trackId,
  entries,
  minYear,
  maxYear,
  yearHeight,
  showAxis = false,
  showLabel = true,
}: RecordTrackProps) {
  const meta = recordTracks.find((track) => track.id === trackId);
  if (!meta) return null;

  const topPad = 40;
  const bottomPad = 24;
  const axisWidth = 44;
  const trackLeft = showAxis ? axisWidth : 0;
  const height = topPad + (maxYear - minYear) * yearHeight + bottomPad;
  const y = (year: number) => topPad + (year - minYear) * yearHeight;

  const sorted = [...entries].sort((a, b) => a.start - b.start);
  const firstYear = sorted[0]?.start ?? minYear;
  const segments = mergeSegments(entries, maxYear);
  const years = axisYears(minYear, maxYear);

  return (
    <div className="relative" style={{ height }}>
      {showAxis
        ? years.map((year) => (
            <div key={`axis-${year}`}>
              <span
                className="absolute left-0 w-8 -translate-y-1/2 text-right font-mono text-[10px] text-faint"
                style={{ top: y(year) }}
              >
                {year}
              </span>
              <div
                className="record-hairline"
                style={{ top: y(year), left: axisWidth }}
                aria-hidden="true"
              />
            </div>
          ))
        : null}

      {showLabel ? (
        <span
          className="absolute left-3 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em]"
          style={{ top: y(firstYear) - 22, color: meta.color, left: trackLeft + 12 }}
        >
          {meta.label}
        </span>
      ) : null}

      {segments.map((segment) => (
        <div key={`segment-${segment.start}-${segment.end}`}>
          <div
            className={`absolute w-[2px] ${
              meta.dashed ? 'track-line--community' : ''
            }`}
            style={{
              left: trackLeft,
              top: y(segment.start),
              height: Math.max(2, y(segment.end) - y(segment.start)),
              backgroundColor: meta.dashed ? undefined : meta.color,
            }}
            aria-hidden="true"
          />
          <div
            className="absolute h-px w-2"
            style={{
              left: trackLeft - 3,
              top: y(segment.end),
              backgroundColor: meta.color,
              opacity: meta.dashed ? 0.7 : 1,
            }}
            aria-hidden="true"
          />
        </div>
      ))}

      {sorted.map((entry, index) => {
        const end = entry.end ?? 'NOW';
        return (
          <div
            key={`${entry.track}-${entry.start}-${index}`}
            className="absolute"
            style={{ top: y(entry.start) - 6, left: trackLeft + 18, right: 0 }}
          >
            <span
              className="absolute h-[2px] w-[10px]"
              style={{ left: -20, top: 6, backgroundColor: meta.color }}
              aria-hidden="true"
            />
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
              {entry.start}–{end}
            </p>
            <p className="mt-1 max-w-[30ch] text-[13px] font-medium leading-snug text-ink">
              {entry.role}
            </p>
            <p className="max-w-[30ch] text-[12px] leading-snug text-muted">{entry.organization}</p>
            {entry.outcomes.map((outcome) => (
              <p key={outcome} className="mt-0.5 max-w-[30ch] text-[11px] leading-snug text-faint">
                {outcome}
              </p>
            ))}
          </div>
        );
      })}
    </div>
  );
}
