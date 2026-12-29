import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: '#087E75',
          hover: '#00635C',
          foreground: '#FFFFFF',
          container: '#00635C',
          'on-container': '#D0FFF8',
        },
        secondary: {
          DEFAULT: '#D9F3EF',
          muted: '#446460',
          foreground: '#087971',
        },
        tertiary: {
          DEFAULT: '#894429',
          container: '#FFF3EF',
          foreground: '#FFFFFF',
        },
        muted: {
          DEFAULT: '#F1F6F5',
          foreground: '#4A5654',
        },
        accent: {
          DEFAULT: '#D9F3EF',
          foreground: '#087971',
        },
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#181D1C',
        },
        popover: {
          DEFAULT: '#FFFFFF',
          foreground: '#181D1C',
        },
        canvas: '#F7FAF9',
        surface: {
          lowest: '#FFFFFF',
          low: '#F1F6F5',
          DEFAULT: '#EBF1EF',
          high: '#E2EAE8',
          highest: '#D8E2DF',
          variant: '#D9E5E2',
        },
        outline: {
          DEFAULT: '#6E7977',
          variant: '#DCE5E3',
        },
        success: {
          DEFAULT: '#13734C',
          foreground: '#FFFFFF',
          container: '#E6F4EE',
          'on-container': '#0E583A',
        },
        warning: {
          DEFAULT: '#9A5B00',
          foreground: '#FFFFFF',
          container: '#FEF3DC',
          'on-container': '#7A4800',
        },
        destructive: {
          DEFAULT: '#BA1A1A',
          foreground: '#FFFFFF',
          container: '#FDECEC',
          'on-container': '#93000A',
        },
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '8px',
        md: '12px',
        lg: '16px',
        full: '9999px',
      },
      spacing: {
        sidebar: '245px',
        topbar: '64px',
        'page-padding': '24px',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-md': ['28px', { lineHeight: '34px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'headline-lg': ['24px', { lineHeight: '32px', letterSpacing: '-0.3px', fontWeight: '600' }],
        'headline-md': ['20px', { lineHeight: '28px', letterSpacing: '-0.2px', fontWeight: '600' }],
        'title-lg': ['16px', { lineHeight: '24px', letterSpacing: '-0.1px', fontWeight: '600' }],
        'title-md': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '600' }],
        'body-lg': ['15px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['13px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['13px', { lineHeight: '18px', letterSpacing: '0.1px', fontWeight: '500' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.2px', fontWeight: '500' }],
        'label-sm': ['12px', { lineHeight: '14px', letterSpacing: '0.3px', fontWeight: '600' }],
        'mono-sm': ['12px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '500' }],
      },
      boxShadow: {
        card: '0 1px 2px rgba(24, 29, 28, 0.04)',
        popover: '0 8px 24px rgba(24, 29, 28, 0.08)',
      },
      transitionDuration: {
        state: '120ms',
        'surface-enter': '200ms',
        'surface-exit': '140ms',
      },
      transitionTimingFunction: {
        state: 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
        'surface-exit': 'cubic-bezier(0.3, 0, 1, 1)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(4px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 200ms cubic-bezier(0.2, 0, 0, 1)',
        'slide-in-right': 'slide-in-right 200ms cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
