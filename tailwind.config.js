/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#030307",
        surface: "rgba(10, 10, 20, 0.6)",
        accent: {
          blue: "#4680ff",
          cyan: "#22d3ee",
          purple: "#c084fc",
          magenta: "#e879f9",
          neon: "#00f3ff",
        }
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        heading: ['Space Grotesk', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
