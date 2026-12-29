/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,js,jsx,ts,tsx,vue,svelte,astro}',
    './index.html',
  ],
  // High contrast mode handled via @media (prefers-contrast: more) in CSS,
  // not via darkMode class. Keep 'class' for potential future theming.
  darkMode: 'class',

  theme: {
    extend: {
      /* ==========================================================================
         Colors — mapped to CSS variables for single source of truth
         ========================================================================== */
      colors: {
        primary: {
          50: 'var(--primary-50)',
          100: 'var(--primary-100)',
          200: 'var(--primary-200)',
          300: 'var(--primary-300)',
          400: 'var(--primary-400)',
          500: 'var(--primary-500)',
          600: 'var(--primary-600)',
          700: 'var(--primary-700)',
        },
        accent: {
          500: 'var(--accent-500)',
          600: 'var(--accent-600)',
        },
        red: {
          500: 'var(--red-500)',
          600: 'var(--red-600)',
        },
        warning: {
          500: 'var(--warning-500)',
          600: 'var(--warning-600)',
        },
        neutral: {
          0: 'var(--neutral-0)',
          50: 'var(--neutral-50)',
          100: 'var(--neutral-100)',
          200: 'var(--neutral-200)',
          300: 'var(--neutral-300)',
          400: 'var(--neutral-400)',
          500: 'var(--neutral-500)',
          600: 'var(--neutral-600)',
          700: 'var(--neutral-700)',
          800: 'var(--neutral-800)',
          900: 'var(--neutral-900)',
        },
        /* Semantic aliases — use these in components */
        bg: 'var(--color-bg)',
        'bg-alt': 'var(--color-bg-alt)',
        surface: 'var(--color-surface)',
        border: 'var(--color-border)',
        'border-strong': 'var(--color-border-strong)',
        text: 'var(--color-text)',
        'text-secondary': 'var(--color-text-secondary)',
        'text-muted': 'var(--color-text-muted)',
        'text-inverse': 'var(--color-text-inverse)',
        primary: 'var(--color-primary)',
        'primary-hover': 'var(--color-primary-hover)',
        'primary-bg': 'var(--color-primary-bg)',
        accent: 'var(--color-accent)',
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        error: 'var(--color-error)',
        'error-bg': 'var(--color-error-bg)',
        info: 'var(--color-info)',
      },

      /* ==========================================================================
         Font Families
         ========================================================================== */
      fontFamily: {
        bangla: ['var(--font-bangla)'],
        latin: ['var(--font-latin)'],
        mono: ['var(--font-mono)'],
        // Default sans uses Bangla for body, Latin for headings/numbers
        sans: ['var(--font-bangla)', 'var(--font-latin)', 'system-ui', 'sans-serif'],
      },

      /* ==========================================================================
         Font Sizes — Fluid type scale using clamp()
         ========================================================================== */
      fontSize: {
        'display-xl': ['clamp(2.5rem, 4vw, 3.5rem)', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2rem, 3vw, 2.5rem)', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        'display-md': ['clamp(1.5rem, 2vw, 1.75rem)', { lineHeight: '1.3' }],
        'heading-lg': ['1.25rem', { lineHeight: '1.4' }],
        'heading-md': ['1.125rem', { lineHeight: '1.45' }],
        'heading-sm': ['1rem', { lineHeight: '1.5' }],
        'body-lg': ['1.125rem', { lineHeight: '1.75' }],
        'body': ['1rem', { lineHeight: '1.7' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        'label': ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.01em' }],
        'code': ['0.875rem', { lineHeight: '1.6', fontFamily: 'var(--font-mono)' }],
      },

      /* ==========================================================================
         Line Heights (explicit for Bangla)
         ========================================================================== */
      lineHeight: {
        bangla: '1.75',
        body: '1.7',
        tight: '1.4',
        none: '1.2',
      },

      /* ==========================================================================
         Spacing
         ========================================================================== */
      spacing: {
        1: 'var(--space-1)',   // 4px
        2: 'var(--space-2)',   // 8px
        3: 'var(--space-3)',   // 12px
        4: 'var(--space-4)',   // 16px
        5: 'var(--space-5)',   // 20px
        6: 'var(--space-6)',   // 24px
        8: 'var(--space-8)',   // 32px
        10: 'var(--space-10)', // 40px
        12: 'var(--space-12)', // 48px
      },

      /* ==========================================================================
         Border Radius
         ========================================================================== */
      borderRadius: {
        none: 'var(--radius-none)',
        sm: 'var(--radius-sm)',
        DEFAULT: 'var(--radius-md)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        full: 'var(--radius-full)',
      },

      /* ==========================================================================
         Box Shadows
         ========================================================================== */
      boxShadow: {
        0: 'var(--shadow-0)',
        1: 'var(--shadow-1)',
        2: 'var(--shadow-2)',
        3: 'var(--shadow-3)',
        focus: 'var(--shadow-focus)',
      },

      /* ==========================================================================
         Transitions
         ========================================================================== */
      transitionDuration: {
        fast: '150ms',
        normal: '200ms',
        slow: '300ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },

      /* ==========================================================================
         Z-Index
         ========================================================================== */
      zIndex: {
        dropdown: 'var(--z-dropdown)',
        sticky: 'var(--z-sticky)',
        modal: 'var(--z-modal)',
        toast: 'var(--z-toast)',
        toolbar: 'var(--z-toolbar)',
      },

      /* ==========================================================================
         Max Width
         ========================================================================== */
      maxWidth: {
        content: 'var(--content-max-width)',
      },

      /* ==========================================================================
         Screens (Breakpoints)
         ========================================================================== */
      screens: {
        mobile: '390px',   // iPhone 14 width
        tablet: '640px',   // sm
        laptop: '1024px',  // lg
        desktop: '1280px', // xl
        wide: '1440px',    // 2xl
      },

      /* ==========================================================================
         Container
         ========================================================================== */
      container: {
        center: true,
        padding: {
          DEFAULT: 'var(--container-padding-mobile)',
          tablet: 'var(--container-padding-tablet)',
          desktop: 'var(--container-padding-desktop)',
        },
        screens: {
          mobile: '100%',
          tablet: '720px',
          laptop: '1024px',
          desktop: '1200px',
        },
      },

      /* ==========================================================================
         Animation
         ========================================================================== */
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 1.5s linear infinite',
        'accordion-down': 'accordion-down 200ms ease-out',
        'accordion-up': 'accordion-up 200ms ease-out',
        'fade-in': 'fade-in 150ms ease-out',
        'slide-up': 'slide-up 200ms ease-out',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0', opacity: '0' },
          to: { height: 'var(--radix-accordion-content-height)', opacity: '1' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)', opacity: '1' },
          to: { height: '0', opacity: '0' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-up': {
          from: { transform: 'translateY(10px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },

  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/container-queries'),
  ],

  // Safelist classes used dynamically (e.g., via CMS or JS)
  safelist: [
    'font-size-small',
    'font-size-large',
    'high-contrast',
    'bangla-numerals',
    'bangla-digits',
    { pattern: /bg-(primary|accent|error|warning|success)-(50|100|500|600)/ },
    { pattern: /text-(primary|accent|error|warning|success)-(500|600|700)/ },
    { pattern: /border-(primary|accent|error|warning|success)-(500|600)/ },
    { pattern: /shadow-(1|2|3|focus)/ },
  ],
}