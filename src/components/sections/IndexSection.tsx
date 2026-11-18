import type { ReactNode } from "react";
import { profile } from "../../content/profile";
import { DocumentIcon, ExternalIcon } from "../Icons";

function StatusRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="statusrow grid grid-cols-[5.25rem_1fr] gap-4 border-b border-line/70 py-2.5 lg:h-[5em]">
      <div className="flex flex-col justify-around">
        <dt className="h-fit pt-0.5 font-mono text-[11px] uppercase tracking-[0.1em] text-faint">
          {label}
        </dt>
      </div>
      <div className="flex flex-col justify-around">
        <dd className="h-fit min-w-0 text-[13px] leading-snug text-ink">
          {children}
        </dd>
      </div>
    </div>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="link inline-flex items-center gap-1.5"
    >
      {children}
      <ExternalIcon className="h-3 w-3 shrink-0 text-faint" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function IndexSection() {
  return (
    <section
      id="index"
      aria-labelledby="index-title"
      className="relative flex min-h-[92svh] flex-col justify-center h-dvh"
    >
      <div className="shell grid grid-cols-12 gap-x-6 gap-y-14">
        <div className="col-span-12 md:col-span-7 flex flex-col justify-around">
          {/* <p className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            <span className="h-px w-6 bg-accent/80" aria-hidden="true" />
            {profile.eyebrow}
          </p> */}

          <div>
            <h1
              id="index-title"
              data-section-title
              tabIndex={-1}
              className="max-w-[9ch] text-[clamp(3.5rem,8vw,6rem)] font-medium leading-[0.95] tracking-[-0.045em] text-ink"
            >
              {profile.name}
            </h1>

            <p className="mt-7 max-w-[40ch] text-[clamp(1.05rem,1.55vw,1.3rem)] leading-[1.55] text-muted">
              {profile.sentence}
            </p>
          </div>
        </div>

        <div className="col-span-12 md:col-span-5 md:col-start-8 lg:col-span-5 lg:col-start-8">
          <dl className="border-t border-line">
            <StatusRow label="CURRENT">{profile.currentRole}</StatusRow>
            <StatusRow label="FOCUS">{profile.focus}</StatusRow>
            <StatusRow label="STATUS">{profile.status}</StatusRow>
            <StatusRow label="EMAIL">
              <a href={`mailto:${profile.email}`} className="link">
                {profile.email}
              </a>
            </StatusRow>
            <StatusRow label="GITHUB">
              <ExternalLink href={profile.github}>GitHub</ExternalLink>
            </StatusRow>
            <StatusRow label="LINKEDIN">
              <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
            </StatusRow>
            <StatusRow label="RÉSUMÉ">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="link inline-flex items-center gap-2 text-accent"
                aria-label={`Résumé — ${profile.resumeMeta}, opens in a new tab`}
                style={{ textDecorationColor: "rgba(217, 160, 91, 0.5)" }}
              >
                <DocumentIcon className="h-4 w-4 shrink-0" />
                <span>Résumé</span>
                <span className="border border-accent/40 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
                  PDF
                </span>
                <ExternalIcon className="h-3 w-3 shrink-0" />
              </a>
            </StatusRow>
          </dl>
        </div>
      </div>
      <div
        className="w-full h-4 bottom-5 absolute flex justify-around"
        aria-hidden="true"
      >
        <div className="hint-line" />
      </div>
    </section>
  );
}
