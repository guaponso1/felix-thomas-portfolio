import { useState } from "react";
import { MODEL, POLAROIDS } from "../data/model";

/**
 * Phase 3 — THE REALNESS MATRIX.
 *
 * Stark two-pane layout:
 *   LEFT  (sticky)     — architectural monospace spec sheet
 *   RIGHT (scrollable) — raw, unretouched polaroid stream
 *
 * Interaction: hovering a polaroid scales its frame slightly and shifts
 * the whole section from deep charcoal to pitch black, pushing every
 * other element back and letting natural skin tones carry the frame.
 */
export default function Digitals() {
  const [focused, setFocused] = useState(false);

  return (
    <section
      className="relative grid md:grid-cols-2 transition-colors duration-700 ease-out"
      style={{ backgroundColor: focused ? "#050505" : "#111110" }}
      aria-label="Digitals and measurements"
    >
      {/* ---------------- LEFT — sticky spec sheet ---------------- */}
      <div className="md:sticky md:top-0 md:h-screen flex flex-col justify-between px-6 md:px-12 py-16 md:py-20 border-r border-slate-raw/40">
        <div>
          <p className="font-mono text-[10px] tracking-editorial text-ash mb-10">
            THE REALNESS MATRIX — RAW / UNRETOUCHED
          </p>
          <h2 className="font-display text-5xl md:text-6xl leading-none mb-16">
            Digitals
          </h2>

          {/* measurements — hairline table, mono, no ornament */}
          <dl className="font-mono text-sm font-light">
            {MODEL.stats.map((s) => (
              <div
                key={s.label}
                className="flex justify-between border-t border-slate-raw/60 py-4"
              >
                <dt className="tracking-wide2 text-ash">{s.label}</dt>
                <dd className="text-bone">{s.value}</dd>
              </div>
            ))}
            {MODEL.attributes.map((a) => (
              <div
                key={a.label}
                className="flex justify-between border-t border-slate-raw/60 py-4"
              >
                <dt className="tracking-wide2 text-ash">{a.label}</dt>
                <dd className="text-bone">{a.value}</dd>
              </div>
            ))}
            <div className="border-t border-slate-raw/60" />
          </dl>
        </div>

        <p className="font-mono text-[10px] tracking-editorial text-ash mt-16">
          {MODEL.agency} — {MODEL.name}
        </p>
      </div>

      {/* --------------- RIGHT — polaroid stream ------------------ */}
      <div className="flex flex-col gap-24 px-6 md:px-16 py-24">
        {POLAROIDS.map((p) => (
          <figure
            key={p.caption}
            data-cursor="VIEW"
            className="group transition-transform duration-500 ease-out hover:scale-[1.02]"
            onMouseEnter={() => setFocused(true)}
            onMouseLeave={() => setFocused(false)}
          >
            <div className="border border-bone/15 p-2 md:p-3 bg-ink/40">
              <img
                className="block w-full aspect-[3/4] object-cover"
                src={p.src}
                width={720}
                height={960}
                alt={`Felix Thomas — ${p.caption.toLowerCase()}`}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="mt-3 font-mono text-[9px] tracking-wide2 text-ash group-hover:text-bone transition-colors duration-500">
              {p.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
