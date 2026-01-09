/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090b", // zinc-950
        surface: "#18181b",    // zinc-900
        primary: "#8b5cf6",    // violet-500 (Premium Purple)
        "primary-dark": "#7c3aed", // violet-600
        secondary: "#10b981",  // emerald-500
        accent: "#f43f5e",     // rose-500 (Alerts)
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

