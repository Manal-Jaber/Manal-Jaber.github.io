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
        // Readable purple for text and links (6.4:1 on the background).
        accent: token("accent"),
        muted: token("muted"),
      },
      fontFamily: {
        // Headings and short display lines. Body text uses the system sans.
        display: ["var(--font-preahvihear)", "ui-sans-serif", "system-ui"],
      },
      keyframes: {
        ticker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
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
      },
    },
  },
  plugins: [],
};
