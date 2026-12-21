/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      padding: {
        DEFAULT: "1rem",
        sm: "2rem",
        lg: "4rem",
        xl: "5rem",
        "2xl": "6rem",
      },
    },

    extend: {
      colors: {
        "dark-blue-950": "hsl(207, 26%, 17%)",
        "dark-blue-900": "hsl(209, 23%, 22%)",
        "light-grey-950": "hsl(200, 15%, 8%)",
        "light-grey-400": "hsl(0, 0%, 50%)",
        "light-grey-50": "hsl(0, 0%, 99%)",
      },
      fontSize: {
        "fz-1": ["14px", { fontWeight: "800" }],
        "fz-2": ["14px", { fontWeight: "600" }],
        "fz-3": ["16px", { fontWeight: "600" }],
        "fz-4": ["14px", { fontWeight: "300" }],
      },
    },
  },
  plugins: [],
};
