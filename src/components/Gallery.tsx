import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SPREADS } from "../data/model";
import { motionEnabled } from "../lib/motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Phase 2 — THE CONTINUOUS CANVAS (gallery daylight).
 *
 * A pinned section converting vertical scroll into a horizontal timeline.
 * Every photograph sits in a white comp-card mat — the same object
 * language as the agency book the imagery came from.
 *
 * Motion layers, separated from render logic below:
 *   1. TRACK    — the horizontal drive, scrubbed to scroll position
 *   2. GHOST    — an oversized outlined display word gliding behind
 *                 the prints at half speed (abstract depth layer)
 *   3. PARALLAX — per-image drift at variable velocity (data-speed)
 *   4. WARP     — scroll-velocity distortion: prints shear during fast
 *                 scrolls, settle crisp as motion decays
 *   5. REVEAL   — each mat wipes open (clip-path) as it enters
 */
export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const ghost = ghostRef.current;
    if (!section || !track || !ghost) return;
    if (!motionEnabled()) return;

    const ctx = gsap.context(() => {
      const distance = () => track.scrollWidth - window.innerWidth;

      const spreads = gsap.utils.toArray<HTMLElement>(".spread");
      const imgs = gsap.utils.toArray<HTMLElement>(".spread-img");
      const mats = gsap.utils.toArray<HTMLElement>(".spread-mat");

      /* --------------------- 4. WARP (velocity) -------------------- */
      const warp = { velocity: 0 };

      const applyWarp = () => {
        gsap.set(imgs, {
          skewX: gsap.utils.clamp(-8, 8, warp.velocity / -350),
          scaleX: 1 + Math.min(Math.abs(warp.velocity) / 18000, 0.08),
        });
      };

      /* --------------------- 5. REVEAL wipes ----------------------- */
      // Pre-built paused tweens, played once as each mat enters the
      // viewport. Positions are checked manually in the drive's onUpdate
      // (containerAnimation triggers are unreliable across refreshes).
      const reveals = mats.map((el) =>
        gsap.fromTo(
          el,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 1.1,
            ease: "power3.out",
            paused: true,
          },
        ),
      );

      /* -------------------- 3. PARALLAX layers --------------------- */
      // Drift each print vertically as it crosses the viewport: progress
      // 0 (entering right) → 1 (leaving left), scaled by its data-speed.
      const applyParallax = () => {
        const vw = window.innerWidth;
        spreads.forEach((el) => {
          const speed = parseFloat(el.dataset.speed ?? "1");
          const r = el.getBoundingClientRect();
          const p = gsap.utils.clamp(0, 1, (vw - r.left) / (vw + r.width));
          gsap.set(el, {
            yPercent: gsap.utils.interpolate(
              (speed - 1) * 18,
              (1 - speed) * 18,
              p,
            ),
          });
        });
      };

      const checkReveals = () => {
        const edge = window.innerWidth * 0.95;
        mats.forEach((el, i) => {
          if (el.getBoundingClientRect().left < edge) reveals[i].play();
        });
      };

      /* ----------------------- 1. TRACK drive ---------------------- */
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1, // slight lag = weight, like sliding physical prints
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            /* 2. GHOST word — glides behind the prints at 40% speed */
            gsap.set(ghost, { x: -distance() * 0.4 * self.progress });

            applyParallax();
            checkReveals();

            // Feed scroll velocity into the warp, then let it decay —
            // prints settle into crisp focus as scrolling decelerates.
            const v = self.getVelocity();
            if (Math.abs(v) > Math.abs(warp.velocity)) {
              warp.velocity = v;
              gsap.to(warp, {
                velocity: 0,
                duration: 0.9,
                ease: "power3.out",
                overwrite: true,
                onUpdate: applyWarp,
              });
            }
          },
        },
      });

      // Initial pass so prints already in view reveal without scrolling.
      checkReveals();
      applyParallax();
    }, section);

    return () => ctx.revert();
  }, []);

  /* ------------------------- render only ------------------------- */
  return (
    <section
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-paper"
      data-cursor="DRAG"
      aria-label="Editorial gallery"
    >
      {/* abstract depth layer — outlined ghost word behind the prints */}
      <div
        ref={ghostRef}
        className="absolute top-1/2 -translate-y-1/2 left-[20vw] whitespace-nowrap font-display text-[30vw] leading-none select-none pointer-events-none"
        style={{
          color: "transparent",
          WebkitTextStroke: "1px rgba(180, 188, 172, 0.65)", // sage hairline
        }}
        aria-hidden="true"
      >
        CANVAS
      </div>

      <div
        ref={trackRef}
        className="relative flex h-full items-center gap-[8vw] px-[10vw] w-max will-change-transform"
      >
        {/* opening slate */}
        <div className="shrink-0 w-[60vw] md:w-[28vw]">
          <p className="font-mono text-[10px] tracking-editorial text-ash mb-6">
            SELECTED WORK
          </p>
          <h2 className="font-display text-6xl md:text-7xl leading-none text-ink">
            The
            <br />
            Continuous
            <br />
            Canvas
          </h2>
        </div>

        {/* floating comp-card mats at variable heights */}
        {SPREADS.map((s, i) => (
          <figure
            key={s.caption}
            className={`spread shrink-0 ${s.offset}`}
            data-speed={s.speed}
          >
            <div className="spread-mat bg-mat border border-line p-3 md:p-4">
              <div className="overflow-hidden">
                <img
                  className="spread-img block h-[48vh] md:h-[58vh] w-auto object-cover will-change-transform"
                  src={s.src}
                  width={s.w}
                  height={s.h}
                  alt={`Felix Thomas — ${s.caption.toLowerCase()}`}
                  loading={i < 2 ? "eager" : "lazy"}
                  decoding="async"
                />
              </div>
            </div>
            <figcaption className="mt-4 flex justify-between font-mono text-[9px] tracking-wide2 text-ash">
              <span>{s.caption}</span>
              <span className="text-ink/70">
                {s.via} — {String(i + 1).padStart(2, "0")} /{" "}
                {String(SPREADS.length).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
        ))}

        {/* closing slate */}
        <div className="shrink-0 w-[40vw] md:w-[20vw]">
          <p className="font-mono text-[10px] tracking-editorial text-ash">
            END OF SPREADS —<br />
            PORTRAITS FOLLOW
          </p>
        </div>
      </div>
    </section>
  );
}
