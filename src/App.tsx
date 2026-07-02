import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import Cursor from "./components/Cursor";
import Gate from "./components/Gate";
import Gallery from "./components/Gallery";
import Digitals from "./components/Digitals";
import Booking from "./components/Booking";

gsap.registerPlugin(ScrollTrigger);

/**
 * App shell.
 * Owns the global smooth-scroll engine (Lenis) and wires it into GSAP's
 * ticker so ScrollTrigger and Lenis share a single rAF loop — one clock,
 * no fighting schedulers, stable 60fps.
 */
export default function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return; // native scroll, no kinetics

    /* -------------------- smooth scroll engine -------------------- */
    const lenis = new Lenis({
      duration: 1.15, // weighty, print-like glide
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Cursor />

      <main>
        {/* Phase 1 — The Gate */}
        <Gate />

        {/* Phase 2 — The Continuous Canvas */}
        <Gallery />

        {/* Phase 3 — The Realness Matrix */}
        <Digitals />

        {/* Phase 4 — Magnetic Interface */}
        <Booking />
      </main>
    </>
  );
}
