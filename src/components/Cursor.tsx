import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Custom cursor — a low-opacity ring that trails the pointer with damping
 * and morphs contextually: any element carrying `data-cursor="DRAG"` (etc.)
 * grows the ring and prints micro-text inside it.
 *
 * Hidden entirely on coarse pointers (touch) via CSS.
 */
export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!ring || !label) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    /* ---------------------- movement (damped) ---------------------- */
    const xTo = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    /* ------------------- contextual morphing ----------------------- */
    // Event delegation: one listener, any depth of nesting.
    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>(
        "[data-cursor]",
      );
      if (target) {
        label.textContent = target.dataset.cursor ?? "";
        ring.classList.add("is-active");
      } else {
        label.textContent = "";
        ring.classList.remove("is-active");
      }
    };

    const onDown = () => gsap.to(ring, { scale: 0.8, duration: 0.2 });
    const onUp = () => gsap.to(ring, { scale: 1, duration: 0.3 });

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <div ref={ringRef} className="cursor-ring" aria-hidden="true">
      <span
        ref={labelRef}
        className="font-mono text-[9px] tracking-wide2 text-bone select-none"
      />
    </div>
  );
}
