/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-roboto)", "sans-serif"],
      },
      colors: {
        primary: {
          light: "#818CF8", // indigo-400
          DEFAULT: "#6366F1", // indigo-500
          dark: "#4338CA", // indigo-700
        },
        accent: "#EC4899", // pink-500
      },
    },
  },
  plugins: [],
};
