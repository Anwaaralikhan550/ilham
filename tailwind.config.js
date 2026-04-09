/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: "#F4F1EC",
        surface: "#FBF9F5",
        "surface-dim": "#EFEAE2",
        "surface-container": "#F7F3EE",
        "surface-container-low": "#F1ECE5",
        "surface-container-lowest": "#FFFCF8",
        "surface-container-high": "#ECE5DC",
        "surface-container-highest": "#E2D8CB",
        "surface-bright": "#DCCFC0",
        "surface-variant": "#C9BCAA",
        primary: "#1E1A17",
        "primary-dim": "#161310",
        secondary: "#8C6A43",
        tertiary: "#B08457",
        outline: "#B8AA98",
        "outline-variant": "#D7CDC0",
        "on-surface": "#1F1B17",
        "on-surface-variant": "#5A5148",
        "on-primary": "#FFFFFF",
        "on-primary-fixed": "#FFFFFF",
      },
      fontFamily: {
        headline: ["Cormorant Garamond", "serif"],
        body: ["Manrope", "sans-serif"],
        label: ["Montserrat", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.75rem",
        lg: "0.875rem",
        xl: "1rem",
        "2xl": "1.25rem",
        full: "9999px",
      },
    },
  },
  plugins: [],
};
