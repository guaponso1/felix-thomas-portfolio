import { useState } from "react";
import { AGENCIES, MODEL, POLAROIDS } from "../data/model";

/**
 * Phase 3 — THE REALNESS MATRIX (gallery daylight).
 *
 * Stark two-pane layout:
 *   LEFT  (sticky)     — architectural monospace spec sheet on putty
 *   RIGHT (scrollable) — portrait selects in comp-card mats
 *
 * Interaction: hovering a portrait scales its mat slightly and washes
 * the whole section from paper toward the pale sage of the studio
 * backdrops — the room changes light around the picture.
 */
export default function Digitals() {
  const [focused, setFocused] = useState(false);

  return (
    <section
      className="relative grid md:grid-cols-2 transition-colors duration-700 ease-out"
      style={{ backgroundColor: focused ? "#C9D0C1" : "#ECEBE6" }}
      aria-label="Portraits and measurements"
    >
      {/* ---------------- LEFT — sticky spec sheet ---------------- */}
      <div className="md:sticky md:top-0 md:h-screen flex flex-col justify-between px-6 md:px-12 py-16 md:py-20 border-r border-line bg-putty/30">
        <div>
          <p className="font-mono text-[10px] tracking-editorial text-ash mb-10">
            THE REALNESS MATRIX — PORTRAIT SELECTS
          </p>
          <h2 className="font-display text-5xl md:text-6xl leading-none mb-16 text-ink">
            Portraits
          </h2>

          {/* measurements — hairline table, mono, no ornament */}
          <dl className="font-mono text-sm font-light">
            {MODEL.stats.map((s) => (
              <div
                key={s.label}
                className="flex justify-between border-t border-line py-4"
              >
                <dt className="tracking-wide2 text-ash">{s.label}</dt>
                <dd className="text-ink">{s.value}</dd>
              </div>
            ))}
            {MODEL.attributes.map((a) => (
              <div
                key={a.label}
                className="flex justify-between border-t border-line py-4"
              >
                <dt className="tracking-wide2 text-ash">{a.label}</dt>
                <dd className="text-ink">{a.value}</dd>
              </div>
            ))}
            <div className="border-t border-line" />
          </dl>
        </div>

        <p className="font-mono text-[10px] tracking-editorial text-ash mt-16">
          {AGENCIES.map((a) => a.name).join(" · ")} — {MODEL.name}
        </p>
      </div>

      {/* --------------- RIGHT — portrait stream ------------------ */}
      <div className="flex flex-col gap-24 px-6 md:px-16 py-24">
        {POLAROIDS.map((p) => (
          <figure
            key={p.caption}
            data-cursor="VIEW"
            className="group transition-transform duration-500 ease-out hover:scale-[1.02]"
            onMouseEnter={() => setFocused(true)}
            onMouseLeave={() => setFocused(false)}
          >
            <div className="bg-mat border border-line p-2 md:p-3">
              <img
                className="block w-full aspect-[3/4] object-cover"
                src={p.src}
                width={p.w}
                height={p.h}
                alt={`Felix Thomas — ${p.caption.toLowerCase()}`}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="mt-3 flex justify-between font-mono text-[9px] tracking-wide2 text-ash group-hover:text-ink transition-colors duration-500">
              <span>{p.caption}</span>
              <span>{p.via}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
