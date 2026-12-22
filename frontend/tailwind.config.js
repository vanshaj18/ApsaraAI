/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "var(--brand-primary)",
          background: "var(--brand-background)",
          neutral: "var(--brand-neutral)",
          accent: "var(--brand-accent)",
          danger: "var(--brand-danger)",
          dark: "var(--brand-dark)",
        },
        surface: "var(--surface-white)",
        ink: "var(--text-primary)",
        line: "var(--border-subtle)",
      },
      fontFamily: {
        sans: ["Geist Sans", "system-ui", "sans-serif"],
        mono: ["Geist Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        hero: ["56px", { lineHeight: "1.1", fontWeight: "600" }],
        page: ["30px", { lineHeight: "1.2", fontWeight: "600" }],
        section: ["20px", { lineHeight: "1.3", fontWeight: "600" }],
        card: ["16px", { lineHeight: "1.4", fontWeight: "600" }],
        body: ["14px", { lineHeight: "1.5", fontWeight: "400" }],
        nav: ["14px", { lineHeight: "1.4", fontWeight: "500" }],
        meta: ["12px", { lineHeight: "1.4", fontWeight: "400" }],
        data: ["28px", { lineHeight: "1.2", fontWeight: "600" }],
      },
      maxWidth: {
        content: "1120px",
        reading: "720px",
      },
      borderRadius: {
        control: "8px",
        card: "12px",
      },
      boxShadow: {
        menu: "0 8px 24px rgba(16, 43, 53, 0.08)",
      },
    },
  },
  plugins: [],
}
