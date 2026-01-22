import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // TZ #12: Premium Typography
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['var(--font-heading)', 'Georgia', 'serif'],
        serif: ['var(--font-heading)', 'Georgia', 'serif'],
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        // Premium Palette v1.0
        ocean: {
          DEFAULT: '#30495E',
          hover: '#456175',
          light: '#456175',
        },
        stone: {
          DEFAULT: '#FDFBF9',
          warm: '#FDFBF9',
          border: '#E5E7EB',
        },
        graphite: {
          DEFAULT: '#21272A',
          secondary: '#687280',
          muted: '#9CA3AF',
        },
        navy: {
          DEFAULT: '#1A1F24',
          deep: '#212F3C',
        },
        // Premium Champagne/Gold
        gold: {
          DEFAULT: '#B89968',
          dark: '#8F7A52',
          light: '#CBAF82',
        },
        status: {
          success: '#3D6B5C',
          warning: '#B89968',
          error: '#8B4A4A',
        },
        // Primary = Deep Ocean Blue
        primary: {
          DEFAULT: '#30495E',
          dark: '#212F3C',
          light: '#456175',
          foreground: '#ffffff',
        },
        // Secondary = Champagne
        secondary: {
          DEFAULT: '#B89968',
          dark: '#8F7A52',
          light: '#CBAF82',
        },
        accent: {
          DEFAULT: '#3D6B5C', // Taiga green
          foreground: '#ffffff',
        },
        muted: {
          DEFAULT: '#f5f5f5',
          foreground: '#666666',
        },
      },
      maxWidth: {
        'container': '1280px',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
export default config
