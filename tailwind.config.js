/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#040a1c",
          900: "#071230",
          800: "#0b1c4a",
          700: "#102561",
          600: "#16307c",
        },
        // The codebase uses `blue-*` classes everywhere; remapping them to sapphire
        // shades re-themes the whole app from one place.
        blue: {
          50: "#eef4ff",
          100: "#dbe7fe",
          200: "#bfd3fe",
          300: "#93b4fd",
          400: "#608ffa",
          500: "#3b6ff6",
          600: "#2451d8",
          700: "#1e3eb0",
          800: "#1d368d",
          900: "#1c3070",
        },
        primary: {
          50: "#eef4ff",
          100: "#dbe7fe",
          200: "#bfd3fe",
          300: "#93b4fd",
          400: "#608ffa",
          500: "#3b6ff6",
          600: "#2451d8",
          700: "#1e3eb0",
          800: "#1d368d",
          900: "#1c3070",
        },
        // `teal-*` classes were the old accent color; map them to sapphire too.
        teal: {
          50: "#eef4ff",
          100: "#dbe7fe",
          200: "#bfd3fe",
          300: "#93b4fd",
          400: "#608ffa",
          500: "#3b6ff6",
          600: "#2451d8",
          700: "#1e3eb0",
          800: "#1d368d",
          900: "#1c3070",
        },
        gold: {
          50: "#fdfaeb",
          100: "#faf0c8",
          200: "#f5e08f",
          300: "#efc956",
          400: "#e9b633",
          500: "#d4a017",
          600: "#b17d10",
          700: "#8d5c11",
          800: "#754a15",
          900: "#643e17",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
