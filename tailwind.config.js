/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [
    // if you want the scrollbar plugin (works with v1.3.1 for Tailwind v3):
    // require("tailwind-scrollbar"),
  ],
};
