/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "var(--color-border)", /* light-gray */
        input: "var(--color-input)", /* white */
        ring: "var(--color-ring)", /* warm-terracotta */
        background: "var(--color-background)", /* clean-white */
        foreground: "var(--color-foreground)", /* rich-charcoal */
        surface: "var(--color-surface)", /* warm-cream */
        primary: {
          DEFAULT: "var(--color-primary)", /* warm-terracotta */
          foreground: "var(--color-primary-foreground)", /* white */
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", /* sage-green */
          foreground: "var(--color-secondary-foreground)", /* rich-charcoal */
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", /* clear-red */
          foreground: "var(--color-destructive-foreground)", /* white */
        },
        muted: {
          DEFAULT: "var(--color-muted)", /* warm-cream */
          foreground: "var(--color-muted-foreground)", /* balanced-gray */
        },
        accent: {
          DEFAULT: "var(--color-accent)", /* golden-peach */
          foreground: "var(--color-accent-foreground)", /* rich-charcoal */
        },
        popover: {
          DEFAULT: "var(--color-popover)", /* pure-white */
          foreground: "var(--color-popover-foreground)", /* rich-charcoal */
        },
        card: {
          DEFAULT: "var(--color-card)", /* pure-white */
          foreground: "var(--color-card-foreground)", /* rich-charcoal */
        },
        success: {
          DEFAULT: "var(--color-success)", /* fresh-green */
          foreground: "var(--color-success-foreground)", /* white */
        },
        warning: {
          DEFAULT: "var(--color-warning)", /* warm-amber */
          foreground: "var(--color-warning-foreground)", /* white */
        },
        error: {
          DEFAULT: "var(--color-error)", /* clear-red */
          foreground: "var(--color-error-foreground)", /* white */
        },
        // Brand specific colors
        'sage-green': "var(--color-sage-green)", /* sage-green-brand */
        'terracotta': "var(--color-terracotta)", /* terracotta-brand */
        'golden-yellow': "var(--color-golden-yellow)", /* golden-yellow */
        'deep-forest': "var(--color-deep-forest)", /* deep-forest */
        'warm-cream': "var(--color-warm-cream)", /* warm-cream-bg */
        'charcoal-blue': "var(--color-charcoal-blue)", /* charcoal-blue */
        'energetic-orange': "var(--color-energetic-orange)", /* energetic-orange */
      },
      borderRadius: {
        lg: "var(--radius)", /* 12px */
        md: "calc(var(--radius) - 2px)", /* 10px */
        sm: "calc(var(--radius) - 4px)", /* 8px */
      },
      fontFamily: {
        'headline': ['Poppins', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
        'cta': ['Poppins', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      boxShadow: {
        'warm': '0 4px 16px rgba(198, 93, 0, 0.15)',
        'warm-lg': '0 8px 32px rgba(198, 93, 0, 0.12)',
        'celebration': '0 10px 15px -3px rgba(244, 162, 97, 0.3), 0 4px 6px -2px rgba(244, 162, 97, 0.1)',
        'gentle': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'soft': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      },
      animation: {
        'count-up': 'countUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'pulse-gentle': 'pulse-gentle 2s infinite alternate',
        'slide-in-right': 'slideInRight 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'bounce-subtle': 'bounce-subtle 2s infinite',
      },
      keyframes: {
        countUp: {
          'from': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          'to': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        'pulse-gentle': {
          '0%, 100%': {
            opacity: '1',
          },
          '50%': {
            opacity: '0.8',
          },
        },
        slideInRight: {
          'from': {
            transform: 'translateX(100%)',
            opacity: '0',
          },
          'to': {
            transform: 'translateX(0)',
            opacity: '1',
          },
        },
        'bounce-subtle': {
          '0%, 20%, 50%, 80%, 100%': {
            transform: 'translateY(0)',
          },
          '40%': {
            transform: 'translateY(-4px)',
          },
          '60%': {
            transform: 'translateY(-2px)',
          },
        },
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      backdropBlur: {
        'warm': '10px',
      },
      backgroundImage: {
        'gradient-mesh': 'linear-gradient(45deg, #87A96B 0%, #C65D00 100%)',
        'gradient-mesh-subtle': 'linear-gradient(45deg, rgba(135, 169, 107, 0.1) 0%, rgba(198, 93, 0, 0.1) 100%)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
    require('tailwindcss-animate'),
  ],
}