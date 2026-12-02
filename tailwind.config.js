/** @type {import('tailwindcss').Config} */

// Colours are defined once as CSS variables in src/app/global.css.
const token = (name) => `rgb(var(--color-${name}) / <alpha-value>)`;

module.exports = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: token("background"),
        surface: token("surface"),
        raised: token("raised"),
        // Decorative purple: glows, borders, large shapes. Too dark for text.
        brand: token("brand"),
        // Links and interactive text only (9:1 on the background).
        accent: token("accent"),
        ink: token("ink"),
        muted: token("muted"),
        faint: token("faint"),
        // Star glyphs and the "now" marker only. See THEME.md.
        star: token("star"),
      },
      fontFamily: {
        // The original fonts: Preahvihear for headings and Manal's voice,
        // the system sans for body text (Tailwind's default `font-sans`).
        display: ["var(--font-preahvihear)", "ui-sans-serif", "system-ui"],
        voice: ["var(--font-preahvihear)", "ui-sans-serif", "system-ui"],
        // Arabic uses the system's Arabic font; Preahvihear has no Arabic.
        arabic: ["ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        ticker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        orbit: {
          to: { transform: "rotate(360deg)" },
        },
        pulse_ring: {
          "0%": { transform: "scale(0.6)", opacity: "0.7" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        wobble: {
          "0%, 100%": { transform: "translate(0px, -30px)" },
          "25%": { transform: "translate(30px, 0px)" },
          "50%": { transform: "translate(0px, 30px)" },
          "75%": { transform: "translate(-30px, 0px)" },
        },
      },
      animation: {
        ticker: "ticker 1s ease-in-out infinite",
        wobble: "wobble 3s linear infinite",
        orbit: "orbit 24s linear infinite",
        "orbit-slow": "orbit 60s linear infinite",
        "pulse-ring": "pulse_ring 2.4s ease-out infinite",
      },
    },
  },
  plugins: [],
};
