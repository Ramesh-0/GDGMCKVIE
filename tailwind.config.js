/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#020617",
        slateDeep: "#0f172a",
        gBlue: "#4285F4",
        gRed: "#EA4335",
        gYellow: "#FBBC05",
        gGreen: "#34A853",
      },
      boxShadow: {
        glowBlue: "0 0 0 1px rgba(66,133,244,0.4), 0 18px 60px rgba(66,133,244,0.25)",
        glowMix: "0 0 0 1px rgba(255,255,255,0.1), 0 16px 60px rgba(66,133,244,0.18)",
      },
      backgroundImage: {
        gridTech:
          "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
      },
      fontFamily: {
        display: ["Sora", "Space Grotesk", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulseGlow: "pulseGlow 3.5s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.7" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
