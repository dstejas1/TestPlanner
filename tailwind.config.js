/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3b82f6",
        sidebar: "#1e293b",
        "sidebar-active": "#2563eb",
        "sidebar-hover": "#334155"
      }
    },
  },
  plugins: [],
}
