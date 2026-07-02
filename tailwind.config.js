/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Monochromatic system — no chroma anywhere.
        ink: "#050505", // pitch black — The Gate, Booking
        char: "#111110", // deep charcoal — Digitals resting state
        slate: {
          raw: "#26262a", // raw slate — borders, dividers
        },
        bone: "#f2f1ed", // clean white — type, frames
        ash: "#77767b", // mid gray — captions, metadata
      },
      fontFamily: {
        display: ['"Italiana"', "serif"], // razor-thin elegant serif
        body: ['"Inter"', "sans-serif"],
        mono: ['"IBM Plex Mono"', "monospace"], // architectural specs
      },
      letterSpacing: {
        editorial: "0.35em",
        wide2: "0.2em",
      },
    },
  },
  plugins: [],
};
