/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0F2D4A",
        caramel: "#D6A36A",
        cream: "#F8F5F0",
        coffee: "#6F4E37",
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        premium: "0 24px 80px rgba(15, 45, 74, 0.18)",
      },
      backgroundImage: {
        "bean-pattern":
          "radial-gradient(circle at 20% 20%, rgba(111,78,55,.13) 0 2px, transparent 3px), radial-gradient(circle at 80% 30%, rgba(214,163,106,.16) 0 2px, transparent 3px)",
      },
    },
  },
  plugins: [],
};
