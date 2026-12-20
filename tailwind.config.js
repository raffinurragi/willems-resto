/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./config/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0B0B",
        charcoal: "#171717",
        gold: {
          DEFAULT: "#F9B764",
          light: "#FBCB8E",
          dark: "#D99A45",
        },
        ivory: "#F5F1E8",
        mute: "#A5A5A5",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ["Montserrat", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.28em",
      },
      keyframes: {
        flagin: {
          "0%": { opacity: "0", transform: "rotate(-40deg) scale(0.7)" },
          "100%": { opacity: "1", transform: "none" },
        },
        slowzoom: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
      },
      animation: {
        slowzoom: "slowzoom 22s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};
