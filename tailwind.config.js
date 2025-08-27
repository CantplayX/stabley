/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}", // Next.js pages
    "./components/**/*.{js,ts,jsx,tsx}", // Your components
    "./app/**/*.{js,ts,jsx,tsx}", // App router (if using Next.js 13+)
  ],
  theme: {
    extend: {
      colors: {
        // custom brand colors
        brand: {
          DEFAULT: "#1e40af",
          light: "#60a5fa",
          dark: "#1e3a8a",
        },
        primary: "#0f172a",
        secondary: "#334155",
        accent: "#f59e0b",
      },
      fontFamily: {
        campton: ["Campton", "sans-serif"],
        sans: ["Campton", "sans-serif"],
        heading: ["Campton", "sans-serif"],
      },
      spacing: {
        128: "32rem",
        144: "36rem",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      backgroundImage: {
        "gradient-button":
          "linear-gradient(to right, #BB80FF, #10D7FF, #FFFFFF)",
        "gradient-text": "linear-gradient(to right, #BB80FF, #10D7FF, #FFFFFF)",
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      const newUtilities = {
        ".bg-gradient-button": {
          "background-image":
            "linear-gradient(to right, #BB80FF, #10D7FF, #FFFFFF)",
        },
        ".bg-gradient-text": {
          "background-image":
            "linear-gradient(to right, #BB80FF, #10D7FF, #FFFFFF)",
        },
        ".text-gradient-button": {
          "background-image":
            "linear-gradient(to right, #BB80FF, #10D7FF, #FFFFFF)",
          "-webkit-background-clip": "text",
          "-webkit-text-fill-color": "transparent",
          "background-clip": "text",
        },
        ".text-gradient-text": {
          "background-image":
            "linear-gradient(to right, #BB80FF, #10D7FF, #FFFFFF)",
          "-webkit-background-clip": "text",
          "-webkit-text-fill-color": "transparent",
          "background-clip": "text",
        },
        ".border-gradient-button": {
          "border-image":
            "linear-gradient(to right, #BB80FF, #10D7FF, #FFFFFF) 1",
        },
      };
      addUtilities(newUtilities);
    },
  ],
};
