import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta Oficial do Fortaleza EC
        fec: {
          blue: "#002855",   // Azul profundo
          red: "#CE1126",    // Vermelho sangue
          gold: "#BF9B30",   // Dourado troféu
          dark: "#020617",   // Fundo quase preto (Slate 950)
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'], // Garante que use a fonte Inter se configurada
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      // --- AQUI ESTÁ A MÁGICA DAS ANIMAÇÕES ---
      animation: {
        shine: "shine 2s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 12s linear infinite",
      },
      keyframes: {
        shine: {
          "0%": { left: "-100%" },
          "100%": { left: "200%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;