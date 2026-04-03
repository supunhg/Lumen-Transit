/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        canvas: "#F4F7FB",
        canvasSoft: "#EAF1F8",
        surface: "#FFFFFF",
        primary: "#1746A2",
        primarySoft: "#E7EFFC",
        ink: "#14213D",
        muted: "#5D6B82",
        border: "#D9E3F0",
        success: "#1F9D67",
        warning: "#D8A317",
        danger: "#D9534F",
        highlight: "#C9D9F9"
      },
      borderRadius: {
        card: "24px",
        button: "18px"
      },
      boxShadow: {
        float: "0px 10px 30px rgba(20, 33, 61, 0.08)"
      },
      fontFamily: {
        sans: ["PlusJakartaSans_500Medium"],
        semibold: ["PlusJakartaSans_600SemiBold"],
        bold: ["PlusJakartaSans_700Bold"]
      }
    }
  },
  plugins: []
};
