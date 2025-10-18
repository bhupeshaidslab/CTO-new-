import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx,mdx}', './.storybook/**/*.{ts,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: 'var(--color-canvas)',
        surface: 'var(--color-surface)',
        'surface-raised': 'var(--color-surface-raised)',
        'surface-elevated': 'var(--color-surface-elevated)',
        overlay: 'var(--color-overlay)',
        border: 'var(--color-border)',
        divider: 'var(--color-divider)',
        content: 'var(--color-text)',
        'content-strong': 'var(--color-text-strong)',
        'content-subtle': 'var(--color-text-subtle)',
        'content-muted': 'var(--color-text-muted)',
        'content-inverse': 'var(--color-text-inverted)',
        'content-disabled': 'var(--color-text-disabled)',
        primary: 'var(--color-primary)',
        'primary-hover': 'var(--color-primary-hover)',
        'primary-active': 'var(--color-primary-active)',
        'primary-border': 'var(--color-primary-border)',
        'primary-contrast': 'var(--color-on-primary)',
        secondary: 'var(--color-secondary)',
        'secondary-hover': 'var(--color-secondary-hover)',
        'secondary-contrast': 'var(--color-on-secondary)',
        accent: 'var(--color-accent)',
        'accent-hover': 'var(--color-accent-hover)',
        'accent-contrast': 'var(--color-on-accent)',
        success: 'var(--color-success)',
        'success-hover': 'var(--color-success-hover)',
        'success-contrast': 'var(--color-on-success)',
        info: 'var(--color-info)',
        'info-hover': 'var(--color-info-hover)',
        'info-contrast': 'var(--color-on-info)',
        warning: 'var(--color-warning)',
        'warning-hover': 'var(--color-warning-hover)',
        'warning-contrast': 'var(--color-on-warning)',
        danger: 'var(--color-danger)',
        'danger-hover': 'var(--color-danger-hover)',
        'danger-contrast': 'var(--color-on-danger)',
        'focus-ring': 'var(--focus-ring-color)'
      },
      spacing: {
        '3xs': 'var(--space-1)',
        '2xs': 'var(--space-2)',
        xs: 'var(--space-3)',
        sm: 'var(--space-4)',
        md: 'var(--space-5)',
        lg: 'var(--space-6)',
        xl: 'var(--space-7)',
        '2xl': 'var(--space-8)',
        '3xl': 'var(--space-9)',
        '4xl': 'var(--space-10)'
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular']
      },
      fontSize: {
        xs: ['var(--font-size-xs)', 'var(--line-height-xs)'],
        sm: ['var(--font-size-sm)', 'var(--line-height-sm)'],
        base: ['var(--font-size-md)', 'var(--line-height-md)'],
        lg: ['var(--font-size-lg)', 'var(--line-height-lg)'],
        xl: ['var(--font-size-xl)', 'var(--line-height-xl)'],
        '2xl': ['var(--font-size-2xl)', 'var(--line-height-2xl)'],
        '3xl': ['var(--font-size-3xl)', 'var(--line-height-3xl)'],
        '4xl': ['var(--font-size-4xl)', 'var(--line-height-4xl)'],
        '5xl': ['var(--font-size-5xl)', 'var(--line-height-5xl)'],
        '6xl': ['var(--font-size-6xl)', 'var(--line-height-6xl)']
      },
      borderRadius: {
        xs: 'var(--radius-xs)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
        full: '9999px'
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        DEFAULT: 'var(--shadow-md)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)'
      },
      maxWidth: {
        'content-sm': 'var(--container-width-sm)',
        'content-md': 'var(--container-width-md)',
        'content-lg': 'var(--container-width-lg)',
        'content-xl': 'var(--container-width-xl)'
      },
      ringColor: {
        DEFAULT: 'var(--focus-ring-color)',
        primary: 'var(--color-primary)',
        accent: 'var(--color-accent)',
        danger: 'var(--color-danger)'
      },
      ringOffsetColor: {
        surface: 'var(--color-surface)',
        canvas: 'var(--color-canvas)'
      },
      transitionDuration: {
        DEFAULT: 'var(--transition-duration)',
        fast: 'var(--transition-duration-fast)',
        slow: 'var(--transition-duration-slow)'
      },
      transitionTimingFunction: {
        soft: 'var(--transition-easing)'
      }
    },
    container: {
      center: true,
      padding: {
        DEFAULT: 'var(--space-5)',
        sm: 'var(--space-5)',
        md: 'var(--space-6)',
        lg: 'var(--space-6)',
        xl: 'var(--space-7)'
      }
    }
  },
  plugins: [
    plugin(({ addVariant }) => {
      addVariant('hocus', ['&:hover', '&:focus-visible']);
    })
  ]
};

export default config;
