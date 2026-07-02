import { useEffect, useRef } from "react";
import gsap from "gsap";
import { AGENCIES, GATE_IMAGE } from "../data/model";
import { motionEnabled } from "../lib/motion";

/**
 * Phase 1 — THE GATE (gallery daylight).
 *
 * Warm paper field. Two soft abstract shapes — sage and putty, tones
 * sampled from the portfolio's studio backdrops — drift slowly behind
 * the name like light moving across a wall.
 *
 * The name is set twice, perfectly stacked:
 *   1. an outlined (hairline ink stroke) layer, always visible
 *   2. a real portfolio photograph clipped INTO the letterforms,
 *      windowed by a radial CSS mask that trails the cursor
 */
export default function Gate() {
  const sectionRef = useRef<HTMLElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const mask = maskRef.current;
    if (!section || !mask) return;

    /* ------------- damped mask position (CSS vars, px) ------------- */
    const setX = gsap.quickTo(mask, "--mx", { duration: 0.5, ease: "power3" });
    const setY = gsap.quickTo(mask, "--my", { duration: 0.5, ease: "power3" });

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      setX(e.clientX - rect.left);
      setY(e.clientY - rect.top);
    };
    section.addEventListener("mousemove", onMove, { passive: true });

    /* ------------- abstract layer: slow ambient drift --------------- */
    // Cursor mask above stays active regardless — it only moves when the
    // visitor moves; the ambient/entrance kinetics respect reduced motion.
    if (!motionEnabled()) return () => section.removeEventListener("mousemove", onMove);

    const ctx = gsap.context(() => {
      gsap.to(".drift-a", {
        x: 120,
        y: -60,
        rotation: 20,
        duration: 16,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      gsap.to(".drift-b", {
        x: -100,
        y: 80,
        rotation: -15,
        duration: 20,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      /* --------------------- entrance timeline ---------------------- */
      // fromTo (not from): explicit end values survive React StrictMode's
      // double-mount, which otherwise samples the hidden state as the target.
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          ".gate-line",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1.4, stagger: 0.15, delay: 0.3 },
        )
        .fromTo(
          ".gate-meta",
          { opacity: 0 },
          { opacity: 1, duration: 1.2, stagger: 0.2 },
          "-=0.8",
        );
    }, section);

    return () => {
      section.removeEventListener("mousemove", onMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-paper"
      aria-label="Felix Thomas — introduction"
    >
      {/* abstract ambient shapes, behind everything */}
      <div
        className="drift-shape drift-a bg-sage/60 w-[45vw] h-[45vw] -top-[10vw] -left-[8vw]"
        aria-hidden="true"
      />
      <div
        className="drift-shape drift-b bg-putty/70 w-[38vw] h-[38vw] bottom-[-12vw] right-[-6vw]"
        aria-hidden="true"
      />

      {/* agency eyebrow — both agencies, equal billing */}
      <header className="gate-meta absolute top-0 inset-x-0 z-20 flex items-center justify-between px-6 md:px-12 py-8">
        <p className="font-mono text-[10px] tracking-editorial text-ash">
          {AGENCIES.map((a) => a.name).join(" · ")}
        </p>
        <p className="font-mono text-[10px] tracking-editorial text-ash">
          PORTFOLIO — 2026
        </p>
      </header>

      {/* stacked name layers */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* layer 1 — hairline ink outline, permanent */}
        <h1 className="gate-outline font-display text-center leading-[0.95] text-[16vw] md:text-[15vw] select-none">
          <span className="gate-line block">FELIX</span>
          <span className="gate-line block">THOMAS</span>
        </h1>

        {/* layer 2 — photograph inside the letters, revealed at the cursor */}
        <div
          ref={maskRef}
          className="gate-mask absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <h1
            className="gate-fill font-display text-center leading-[0.95] text-[16vw] md:text-[15vw] select-none"
            style={{ backgroundImage: `url(${GATE_IMAGE})` }}
          >
            <span className="block">FELIX</span>
            <span className="block">THOMAS</span>
          </h1>
        </div>
      </div>

      {/* scroll hint */}
      <footer className="gate-meta absolute bottom-0 inset-x-0 z-20 flex items-center justify-between px-6 md:px-12 py-8">
        <p className="font-mono text-[10px] tracking-editorial text-ash">
          {AGENCIES.map((a) => `${a.division} — ${a.name}`).join(" · ")}
        </p>
        <p className="font-mono text-[10px] tracking-editorial text-ink/50 animate-pulse">
          SCROLL
        </p>
      </footer>
    </section>
  );
}
