export default {
  darkMode: 'class', // enables class-based dark mode
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-amulya)"],
        body: ["var(--font-synonym)"],
      },
      fontSize: {
        base: ['1rem', { lineHeight: '1.5', letterSpacing: '0' }],
        subheading: ['1.25rem', { lineHeight: '1.4', letterSpacing: '-0.01em' }],
        heading: ['1.5rem', { lineHeight: '1.3', letterSpacing: '-0.02em', fontWeight: '600' }],
      },
      lineHeight: {
        relaxed: '1.5',
        snug: '1.4',
        tight: '1.3',
      },
    },
  },
  plugins: [],
};
