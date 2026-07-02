import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { AGENCIES, MODEL } from "../data/model";
import { motionEnabled } from "../lib/motion";

/**
 * Magnetic — wraps a link in an invisible 50px gravity field.
 * Inside the field the element is pulled toward the cursor with damped
 * easing; on exit it snaps home on an elastic curve.
 */
function Magnetic({ children }: { children: ReactNode }) {
  const innerRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const inner = innerRef.current;
    if (!inner) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    gsap.to(inner, {
      x: dx * 0.35,
      y: dy * 0.35,
      duration: 0.6,
      ease: "power3.out",
    });
  };

  const onLeave = () => {
    const inner = innerRef.current;
    if (!inner) return;
    gsap.to(inner, {
      x: 0,
      y: 0,
      duration: 0.9,
      ease: "elastic.out(1, 0.4)",
    });
  };

  return (
    // p-[50px] = the 50px activation radius around the link
    <div className="p-[50px]" onMouseMove={onMove} onMouseLeave={onLeave}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}

/**
 * Phase 4 — MAGNETIC INTERFACE (gallery daylight).
 * Every photograph stripped away. Paper field, one slow sage drift,
 * two magnetic ink links.
 */
export default function Booking() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (!motionEnabled()) return;

    const ctx = gsap.context(() => {
      gsap.to(".drift-c", {
        x: -90,
        y: 50,
        rotation: 12,
        duration: 18,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-paper flex flex-col items-center justify-center"
      aria-label="Booking and contact"
    >
      {/* single ambient shape — quiet, off-center */}
      <div
        className="drift-shape drift-c bg-sage/50 w-[42vw] h-[42vw] top-[20vh] -right-[10vw]"
        aria-hidden="true"
      />

      <p className="relative font-mono text-[10px] tracking-editorial text-ash mb-10">
        REPRESENTATION — TWO AGENCIES, EQUAL BILLING
      </p>

      <Magnetic>
        <h2 className="font-display text-5xl md:text-8xl leading-none text-ink select-none">
          Book Felix
        </h2>
      </Magnetic>

      {/* booking channels — both agencies, identical treatment */}
      <div className="flex flex-col md:flex-row items-center md:gap-4">
        {AGENCIES.map((a) => (
          <Magnetic key={a.name}>
            <a
              href={a.url}
              target="_blank"
              rel="noreferrer"
              data-cursor="BOOK"
              className="font-mono text-xs tracking-editorial text-ash hover:text-ink transition-colors duration-500"
            >
              {a.name} — {a.division} ↗
            </a>
          </Magnetic>
        ))}
      </div>

      <footer className="absolute bottom-0 inset-x-0 flex items-center justify-between px-6 md:px-12 py-8">
        <p className="font-mono text-[9px] tracking-wide2 text-ash/70">
          © 2026 {MODEL.name}
        </p>
        <p className="font-mono text-[9px] tracking-wide2 text-ash/70">
          IMAGERY — KULT LONDON · GUYS MGMT
        </p>
      </footer>
    </section>
  );
}
