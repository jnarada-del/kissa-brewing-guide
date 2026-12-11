/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        washi: '#F7F4EF',
        surface: '#FFFFFF',
        border: '#E5DFD5',
        espresso: '#3B2820',
        roast: '#B87333',
        matcha: '#5A7247',
        ink: '#2B2623',
        muted: '#756B65',
        zebra: '#FAF8F5',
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
