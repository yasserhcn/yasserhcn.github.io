import {
  capabilities,
  capabilityFields,
  provenanceLegend,
} from "../../content/capabilities";
import { SectionHeader } from "../SectionHeader";
import { CapabilityField } from "../capability/CapabilityField";
import { CrossCuttingBand } from "../capability/CrossCuttingBand";

export function CapabilityMapSection() {
  const crossCutting = capabilities.filter(
    (capability) => capability.crossCutting,
  );

  return (
    <section
      id="capability-map"
      aria-labelledby="capability-map-title"
      className="py-24 md:py-32"
    >
      <div className="shell">
        <SectionHeader
          id="capability-map"
          index="04"
          title="Capability Map"
          description="Capabilities grouped by primary field, with their provenance attached to each entry."
        />

        <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[58ch] text-[13px] leading-relaxed text-muted">
            Placed by primary field; several capabilities span more than one.
          </p>

          <dl className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
            {provenanceLegend.map((item) => (
              <div key={item.mark} className="flex items-center gap-1.5">
                <dt className="mark" data-on="true" title={item.meaning}>
                  {item.mark}
                </dt>
                <dd>{item.meaning.split(" ")[0]}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {capabilityFields.map((field) => (
            <CapabilityField
              key={field.id}
              field={field.id}
              label={field.label}
              items={capabilities.filter(
                (capability) =>
                  capability.field === field.id && !capability.crossCutting,
              )}
            />
          ))}
        </div>

        <CrossCuttingBand items={crossCutting} />
      </div>
    </section>
  );
}
