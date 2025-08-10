/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#EF4444",
          soft: "#F28B82"
        },
        beige: "#F9F5F1"
      },
      boxShadow: {
        header: "0 2px 10px rgba(0,0,0,0.08)"
      }
    },
  },
  plugins: [],
}
