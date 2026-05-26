import type { Config } from 'tailwindcss';
import tailwindcssAnimate from 'tailwindcss-animate';
import { fontFamily } from 'tailwindcss/defaultTheme';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        cormorant: ['Cormorant Garamond', 'serif'],
        luxurious: ['Luxurious Script', 'cursive'],
      },
      colors: {
        primary: '#D1B06B',
        secondary: '#1F2732',
        tertiary: '#2E3947',
        'theme-black': '#161D27',
        'theme-lightBlack': '#2E3642',
        'theme-lightGray': '#D7D7D7',
        'theme-gray': '#919191',
        'theme-darkWhite': '#FBFBFB',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      aspectRatio: {
        passport: '591/709',
      },
    },
    container: {
      center: true,
      screens: {
        xl: '1180px',
        '2xl': '1380px',
      },
      padding: {
        DEFAULT: '1rem',
        lg: '0rem',
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
