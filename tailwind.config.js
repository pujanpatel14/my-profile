/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0B0D10",
          panel: "#12151B",
          elevated: "#181C23",
        },
        ink: {
          DEFAULT: "#E7E5E0",
          muted: "#8B9199",
          faint: "#5B6169",
        },
        line: "rgba(231,229,224,0.09)",
        accent: {
          DEFAULT: "#E3A23C",
          dim: "rgba(227,162,60,0.12)",
          soft: "rgba(227,162,60,0.28)",
        },
        sev: {
          critical: "#D64545",
          high: "#E3A23C",
          medium: "#E8C547",
          low: "#4C8BF5",
          info: "#6B7280",
        },
      },
      fontFamily: {
        display: ["Sora", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        panel: "0 1px 0 0 rgba(231,229,224,0.06) inset",
      },
    },
  },
  plugins: [],
};
