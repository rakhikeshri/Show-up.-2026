/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#40a040',
          light: '#40a040',
          dark: '#40a040',
        },
        secondary: {
          DEFAULT: '#f2f9f2',
          light: '#f2f9f2',
          dark: '#f2f9f2',
        },
        good: '#10b981',
        okay: '#f59e0b',
        bad: '#ef4444',
        neutral: '#6b7280',
      },
    },
  },
  plugins: [],
}

