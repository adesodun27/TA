import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        indigo: '#1A2263',   // adire indigo
        deep: '#0F1540',     // the dye at its darkest
        ink: '#151A3D',      // body text on paper
        paper: '#EEF0F7',    // cool undyed cotton
        marigold: '#F2B705', // the one bright thing
        kola: '#B4312A',     // used once, for the live mic dot
      },
      fontFamily: {
        sans: ['"Familjen Grotesk"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
