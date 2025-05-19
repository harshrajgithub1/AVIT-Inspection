/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      bgJoinAsIndividual: {
        'custom-gradient': 'linear-gradient(178.63deg, rgba(247, 252, 255, 0.5) 1.11%, rgba(255, 255, 255, 0.5) 98.79%)',
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      boxShadow: {
        'custom': '0px 2px 2px 0px rgba(0, 0, 0, 0.25)',
        'custom-lg': '0px 4px 4px 0px rgba(0, 0, 0, 0.25)',
      },
      backdropBlur: {
        'custom': '24px', 
      },
      fontFamily: {
        gotham: ['Gotham', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
