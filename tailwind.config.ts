import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1B2A4A",
        marigold: "#F5A623",
        coral: "#E8614A",
        leaf: "#4A8C5C",
        sky: "#5BA4CF",
        cream: "#FAF7F2",

        saffron: "#FFB627",
        "saffron-hover": "#F0A20F",
        "saffron-tint": "#FFF1D6",
        "saffron-ink": "#9A5B00",
        "cobalt-band": "#2665d6",
        "maroon-plate": "#780016",
        "cobalt-deep": "#061492",
        "forest-ink": "#254f1a",
        "lavender-mist": "#e9c0e9",
        "mustard-pop": "#d6a337",
        "ink-black": "#000000",
        "charcoal-pill": "#222222",
        "midnight-ink": "#1e2330",
        "sage-mute": "#676b5f",
        "concrete-tile": "#adadad",
        "silver-border": "#c7c8cb",
        "moss-tint": "#e8efd6",
        "leaf-wash": "#ebffc5",
        "linen-canvas": "#f3f3f1",
        "white-plate": "#ffffff",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
    },
  },
};

export default config;
