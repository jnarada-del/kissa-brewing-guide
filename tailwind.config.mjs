/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        washi: '#F7F4EF',
        surface: '#FFFFFF',
        border: '#E5DFD5',
        borderStrong: '#D6CCBC',
        espresso: '#3B2820',
        roast: '#B87333',
        roastInk: '#8C5622',
        matcha: '#5A7247',
        ink: '#2B2623',
        muted: '#5F5651',
        zebra: '#FAF8F5',
        tipBg: '#FBF3E6',
        tipBd: '#E7CFAA',
        warnBg: '#FBEDE7',
        warnBd: '#E4B9A3',
        warnInk: '#8A3B1E',
        noteBg: '#F2F5EF',
        noteBd: '#CFDAC4',
        noteInk: '#3F5233',
      },
      fontFamily: {
        serif: ['"Shippori Mincho"', 'serif'],
        sans: ['"Noto Sans JP"', 'sans-serif'],
      },
      maxWidth: {
        article: '700px',
        magazine: '1080px',
      },
    },
  },
  plugins: [],
};
