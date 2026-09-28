/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hub: {
          bg: "#070b12",
          header: "#0c111b",
          sidebar: "#0a1019",
          surface: "#0f1622",
          "surface-2": "#141d2b",
          "surface-hover": "#182334",
          line: "#202d3d",
          "line-soft": "#172231",
          text: "#eef6fb",
          muted: "#8293a8",
          subtle: "#56687d",
          cyan: "#36d8db",
          "cyan-bright": "#68f1ed",
          "cyan-soft": "#153d46",
          "cyan-dark": "#0e2a30",
          violet: "#9d83f7",
          "violet-soft": "#7c5cff",
          danger: "#ff7185",
          folder: "#62d7d4",
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Menlo', 'Monaco', 'Consolas', '"Courier New"', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(54, 216, 219, 0.22)',
        'glow-cyan-sm': '0 0 10px rgba(54, 216, 219, 0.18)',
        'glow-card': '0 24px 70px rgba(0, 0, 0, 0.65), 0 0 40px rgba(54, 216, 219, 0.08)',
        'dialog': '0 20px 60px rgba(0, 0, 0, 0.7), 0 0 35px rgba(54, 216, 219, 0.08)',
      }
    },
  },
  plugins: [],
}
