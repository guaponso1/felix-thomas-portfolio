import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SPREADS } from "../data/model";

gsap.registerPlugin(ScrollTrigger);

/**
 * Phase 2 — THE CONTINUOUS CANVAS.
 *
 * A pinned section that converts vertical scroll into a horizontal
 * timeline (the standard ScrollTrigger pin + x-translate technique, so
 * Lenis keeps driving one native vertical scroll — no nested scrollers).
 *
 * Three motion layers, all separated from render logic below:
 *   1. TRACK    — the horizontal drive, scrubbed to scroll position
 *   2. PARALLAX — per-image drift at variable velocity (data-speed),
 *                 hooked to the track via `containerAnimation`
 *   3. WARP     — scroll-velocity distortion: images shear and stretch
 *                 during fast scrolls, settle crisp as motion decays
 */
export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const distance = () => track.scrollWidth - window.innerWidth;

      /* --------------------- 3. WARP (velocity) -------------------- */
      const imgs = gsap.utils.toArray<HTMLElement>(".spread-img");
      const warp = { velocity: 0 };

      const applyWarp = () => {
        gsap.set(imgs, {
          skewX: gsap.utils.clamp(-8, 8, warp.velocity / -350),
          scaleX: 1 + Math.min(Math.abs(warp.velocity) / 18000, 0.08),
        });
      };

      /* ----------------------- 1. TRACK drive ---------------------- */
      const drive = gsap.to(track, {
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
            // Feed scroll velocity into the warp, then let it decay —
            // images settle into crisp focus as scrolling decelerates.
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

      /* -------------------- 2. PARALLAX layers --------------------- */
      gsap.utils.toArray<HTMLElement>(".spread").forEach((el) => {
        const speed = parseFloat(el.dataset.speed ?? "1");
        gsap.fromTo(
          el,
          { yPercent: (speed - 1) * 18 },
          {
            yPercent: (1 - speed) * 18,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              containerAnimation: drive,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  /* ------------------------- render only ------------------------- */
  return (
    <section
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-ink"
      data-cursor="DRAG"
      aria-label="Editorial gallery"
    >
      <div
        ref={trackRef}
        className="flex h-full items-center gap-[8vw] px-[10vw] w-max will-change-transform"
      >
        {/* opening slate */}
        <div className="shrink-0 w-[60vw] md:w-[28vw]">
          <p className="font-mono text-[10px] tracking-editorial text-ash mb-6">
            SELECTED WORK
          </p>
          <h2 className="font-display text-6xl md:text-7xl leading-none">
            The
            <br />
            Continuous
            <br />
            Canvas
          </h2>
        </div>

        {/* floating spreads at variable heights */}
        {SPREADS.map((s, i) => (
          <figure
            key={s.caption}
            className={`spread shrink-0 ${s.offset}`}
            data-speed={s.speed}
          >
            <div className="overflow-hidden">
              <img
                className="spread-img block h-[52vh] md:h-[62vh] w-auto object-cover will-change-transform"
                src={s.src}
                width={s.w}
                height={s.h}
                alt={`Felix Thomas — ${s.caption.toLowerCase()}`}
                loading={i < 2 ? "eager" : "lazy"}
                decoding="async"
              />
            </div>
            <figcaption className="mt-4 flex justify-between font-mono text-[9px] tracking-wide2 text-ash">
              <span>{s.caption}</span>
              <span>{String(i + 1).padStart(2, "0")} / 08</span>
            </figcaption>
          </figure>
        ))}

        {/* closing slate */}
        <div className="shrink-0 w-[40vw] md:w-[20vw]">
          <p className="font-mono text-[10px] tracking-editorial text-ash">
            END OF SPREADS —<br />
            DIGITALS FOLLOW
          </p>
        </div>
      </div>
    </section>
  );
}
