import { useEffect, useRef } from "react";
import gsap from "gsap";
import { GATE_IMAGE, MODEL } from "../data/model";

/**
 * Phase 1 — THE GATE.
 *
 * Full-viewport black screen. The name is set twice, perfectly stacked:
 *
 *   1. an outlined (hairline stroke) layer, always visible
 *   2. an image layer clipped INTO the letterforms (background-clip: text),
 *      windowed by a radial CSS mask that trails the cursor
 *
 * Moving the pointer across the type exposes editorial imagery living
 * behind the glass of the letters. Pure CSS mask + clip — no WebGL cost.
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

    /* --------------------- entrance timeline ----------------------- */
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".gate-line", {
      opacity: 0,
      y: 40,
      duration: 1.4,
      stagger: 0.15,
      delay: 0.3,
    }).from(
      ".gate-meta",
      { opacity: 0, duration: 1.2, stagger: 0.2 },
      "-=0.8",
    );

    return () => {
      section.removeEventListener("mousemove", onMove);
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-ink"
      aria-label="Felix Thomas — introduction"
    >
      {/* agency eyebrow */}
      <header className="gate-meta absolute top-0 inset-x-0 z-20 flex items-center justify-between px-6 md:px-12 py-8">
        <p className="font-mono text-[10px] tracking-editorial text-ash">
          {MODEL.agency}
        </p>
        <p className="font-mono text-[10px] tracking-editorial text-ash">
          PORTFOLIO — 2026
        </p>
      </header>

      {/* stacked name layers */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* layer 1 — hairline outline, permanent */}
        <h1 className="gate-outline font-display text-center leading-[0.95] text-[16vw] md:text-[15vw] select-none">
          <span className="gate-line block">FELIX</span>
          <span className="gate-line block">THOMAS</span>
        </h1>

        {/* layer 2 — image inside the letters, revealed at the cursor */}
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
          MEN&apos;S DIVISION
        </p>
        <p className="font-mono text-[10px] tracking-editorial text-bone/60 animate-pulse">
          SCROLL
        </p>
      </footer>
    </section>
  );
}
