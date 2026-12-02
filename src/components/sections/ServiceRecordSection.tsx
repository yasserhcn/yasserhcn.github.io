import { recordEntries, recordTracks } from '../../content/record';
import type { RecordEntry, RecordTrackId } from '../../content/types';
import { SectionHeader } from '../SectionHeader';
import { RecordTrack } from '../record/RecordTrack';
import { axisYears } from '../record/axis';

const YEAR_HEIGHT = 84;
const TOP_PAD = 40;
const BOTTOM_PAD = 24;
const CURRENT_YEAR = new Date().getFullYear();

const grouped: Record<RecordTrackId, RecordEntry[]> = {
  work: [],
  education: [],
  community: [],
};

for (const entry of recordEntries) {
  grouped[entry.track].push(entry);
}

function rangeFor(entries: RecordEntry[]): { min: number; max: number } {
  const starts = entries.map((entry) => entry.start);
  const ends = entries.map((entry) => entry.end ?? CURRENT_YEAR);
  return {
    min: Math.min(...starts),
    max: Math.max(CURRENT_YEAR, ...ends),
  };
}

export function ServiceRecordSection() {
  const minYear = Math.min(...recordEntries.map((entry) => entry.start));
  const maxYear = Math.max(
    CURRENT_YEAR,
    ...recordEntries.map((entry) => entry.end ?? CURRENT_YEAR),
  );
  const years = axisYears(minYear, maxYear);
  const height = TOP_PAD + (maxYear - minYear) * YEAR_HEIGHT + BOTTOM_PAD;
  const y = (year: number) => TOP_PAD + (year - minYear) * YEAR_HEIGHT;

  return (
    <section
      id="service-record"
      aria-labelledby="service-record-title"
      className="py-24 md:py-32"
    >
      <div className="shell">
        <SectionHeader
          id="service-record"
          index="03"
          title="Service Record"
          note={`${minYear} — ${maxYear}`}
          description="Three tracks on one time axis; the length of a rule is the duration of that track."
        />

        <div className="mt-12 md:mt-16">
          <div className="hidden md:block">
            <div className="relative" style={{ height }}>
              <div className="absolute inset-y-0 left-0 w-14" aria-hidden="true">
                {years.map((year) => (
                  <span
                    key={`year-${year}`}
                    className="absolute right-3 -translate-y-1/2 font-mono text-[11px] text-faint"
                    style={{ top: y(year) }}
                  >
                    {year}
                  </span>
                ))}
              </div>

              <div className="absolute inset-y-0 left-14 right-0">
                {years.map((year) => (
                  <div
                    key={`line-${year}`}
                    className="record-hairline"
                    style={{ top: y(year) }}
                    aria-hidden="true"
                  />
                ))}

                <div className="grid h-full grid-cols-3">
                  {recordTracks.map((track) => (
                    <RecordTrack
                      key={track.id}
                      trackId={track.id}
                      entries={grouped[track.id]}
                      minYear={minYear}
                      maxYear={maxYear}
                      yearHeight={YEAR_HEIGHT}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-12 md:hidden">
            {recordTracks.map((track) => {
              const entries = grouped[track.id];
              if (entries.length === 0) return null;
              const range = rangeFor(entries);

              return (
                <div key={track.id}>
                  <div className="flex items-baseline justify-between gap-4 border-b border-line pb-2">
                    <span
                      className="font-mono text-[11px] uppercase tracking-[0.14em]"
                      style={{ color: track.color }}
                    >
                      {track.label}
                    </span>
                    <span className="font-mono text-[10px] text-faint">
                      {range.min}–{range.max}
                    </span>
                  </div>
                  <div className="mt-2">
                    <RecordTrack
                      trackId={track.id}
                      entries={entries}
                      minYear={range.min}
                      maxYear={range.max}
                      yearHeight={56}
                      showAxis
                      showLabel={false}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
