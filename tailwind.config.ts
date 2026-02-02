import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      animation: {
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "orb-float": "orb-float 6s ease-in-out infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": {
            boxShadow: "0 0 20px 10px rgba(139, 92, 246, 0.3)",
          },
          "50%": {
            boxShadow: "0 0 40px 20px rgba(139, 92, 246, 0.6)",
          },
        },
        "orb-float": {
          "0%, 100%": {
            transform: "translateY(0px) scale(1)",
          },
          "50%": {
            transform: "translateY(-20px) scale(1.05)",
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
