import type { ReactNode } from "react";
import { contact } from "../../content/contact";
import { profile } from "../../content/profile";
import { useSeat } from "../../hooks/useSeat";
import { DocumentIcon, ExternalIcon } from "../Icons";
import { SectionHeader } from "../SectionHeader";

function ContactRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-baseline gap-3 border-b border-line/70 py-3.5 last:border-b-0">
      <dt className="w-24 shrink-0 font-mono text-[11px] uppercase tracking-[0.1em] text-faint md:w-28">
        {label}
      </dt>
      <span className="leader" aria-hidden="true" />
      <dd className="min-w-0 text-right text-[13px] leading-snug text-ink">
        {children}
      </dd>
    </div>
  );
}

export function ContactSection() {
  const seatRef = useSeat<HTMLDivElement>();

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="pb-28 pt-24 md:pb-40 md:pt-32"
    >
      <div className="shell">
        <SectionHeader id="contact" index="05" title="Contact" note="Direct" />

        <div className="mt-10 grid grid-cols-12 gap-6 md:mt-12">
          <div className="col-span-12 md:col-span-10 md:col-start-2 lg:col-span-8 lg:col-start-3">
            <div ref={seatRef} className="seat border border-line p-5 md:p-8">
              <dl>
                <ContactRow label="EMAIL">
                  <a href={`mailto:${contact.email}`} className="link">
                    {contact.email}
                  </a>
                </ContactRow>

                <ContactRow label="GITHUB">
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="link inline-flex items-center gap-1.5"
                  >
                    GitHub
                    <ExternalIcon className="h-3 w-3 shrink-0 text-faint" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </ContactRow>

                <ContactRow label="LINKEDIN">
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="link inline-flex items-center gap-1.5"
                  >
                    LinkedIn
                    <ExternalIcon className="h-3 w-3 shrink-0 text-faint" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </ContactRow>

                <ContactRow label="RÉSUMÉ">
                  <a
                    href={contact.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link inline-flex items-center gap-2 text-accent"
                    aria-label={`Résumé — ${profile.resumeMeta}, opens in a new tab`}
                    style={{ textDecorationColor: "rgba(217, 160, 91, 0.5)" }}
                  >
                    <DocumentIcon className="h-4 w-4 shrink-0" />
                    <span>Résumé</span>
                    <span className="border border-accent/40 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em]">
                      PDF
                    </span>
                    <ExternalIcon className="h-3 w-3 shrink-0" />
                  </a>
                </ContactRow>

                <ContactRow label="LOCATION">{contact.location}</ContactRow>

                <ContactRow label="LAST UPDATED">
                  <span className="font-mono text-[12px] text-muted">
                    {contact.updated}
                  </span>
                </ContactRow>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
