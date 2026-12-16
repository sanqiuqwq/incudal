/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // 中性色：带一点冷紫，与极光强调色统一
        gray: {
          50: '#f8f8fc',
          100: '#f1f1f8',
          200: '#e4e4f0',
          300: '#cdcde0',
          400: '#9f9fb8',
          500: '#74748f',
          600: '#54546b',
          700: '#3c3c52',
          800: '#24243a',
          900: '#15152a',
          950: '#0b0b18'
        },
        // 品牌强调色：紫罗兰
        brand: {
          50: '#f3f0ff',
          100: '#e9e3ff',
          200: '#d5c9ff',
          300: '#b8a3ff',
          400: '#9878ff',
          500: '#7c5cff',
          600: '#6d4aff',
          700: '#5c34e6',
          800: '#4a2bb8',
          900: '#3d2593',
          950: '#241458'
        },
        // 极光辅助色
        aurora: {
          cyan: '#22d3ee',
          teal: '#2dd4bf',
          pink: '#f472b6',
          violet: '#7c5cff',
          blue: '#4f7cff'
        },
        accent: {
          DEFAULT: '#7c5cff',
          hover: '#6d4aff',
          light: '#9878ff'
        },
        // 语义强调色：把 blue 映射到品牌紫，统一全站标签页/链接/徽章
        blue: {
          50: '#f2efff',
          100: '#e8e2ff',
          200: '#d3c7ff',
          300: '#b4a0ff',
          400: '#9377ff',
          500: '#7c5cff',
          600: '#6d4aff',
          700: '#5c34e6',
          800: '#4a2bb8',
          900: '#3d2593',
          950: '#241458'
        },
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444'
      },
      fontFamily: {
        sans: [
          'Inter',
          'Geist',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Noto Sans SC',
          'sans-serif'
        ],
        mono: [
          'Geist Mono',
          'SF Mono',
          'Monaco',
          'Consolas',
          'monospace'
        ]
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem' }]
      },
      borderRadius: {
        DEFAULT: '8px',
        lg: '10px',
        xl: '14px',
        '2xl': '18px',
        '3xl': '24px'
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.06)',
        DEFAULT: '0 2px 8px -2px rgb(0 0 0 / 0.12)',
        border: '0 0 0 1px rgb(255 255 255 / 0.08)',
        glow: '0 0 24px -4px rgba(124, 92, 255, 0.45)',
        'glow-lg': '0 0 60px -12px rgba(124, 92, 255, 0.55)',
        panel: '0 24px 60px -30px rgba(0, 0, 0, 0.65)'
      },
      backgroundImage: {
        'aurora-gradient': 'linear-gradient(115deg, #7c5cff 0%, #4f7cff 35%, #22d3ee 70%, #2dd4bf 100%)',
        'aurora-soft': 'linear-gradient(115deg, rgba(124,92,255,0.16), rgba(34,211,238,0.12) 55%, transparent)',
        'grid-pattern':
          'linear-gradient(to right, rgba(148,148,184,0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,148,184,0.10) 1px, transparent 1px)',
        'dot-pattern': 'radial-gradient(rgba(148,148,184,0.18) 1px, transparent 1px)'
      },
      backgroundSize: {
        grid: '44px 44px',
        dot: '22px 22px'
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)'
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
        aurora: 'auroraDrift 24s ease-in-out infinite alternate',
        'aurora-slow': 'auroraDrift 40s ease-in-out infinite alternate',
        shimmer: 'shimmer 2.6s linear infinite',
        'border-beam': 'borderBeam 6s linear infinite',
        meteor: 'meteor 5s linear infinite',
        float: 'float 7s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3.2s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        'marquee-reverse': 'marqueeReverse 32s linear infinite',
        'grid-fade': 'gridFade 8s ease-in-out infinite',
        'spin-slow': 'spin 9s linear infinite',
        'scan-line': 'scanLine 3.5s ease-in-out infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        auroraDrift: {
          '0%': { transform: 'translate3d(-4%, -3%, 0) scale(1) rotate(0deg)' },
          '50%': { transform: 'translate3d(3%, 4%, 0) scale(1.08) rotate(6deg)' },
          '100%': { transform: 'translate3d(-2%, 2%, 0) scale(1.03) rotate(-4deg)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' }
        },
        borderBeam: {
          '100%': { offsetDistance: '100%' }
        },
        meteor: {
          '0%': { transform: 'rotate(215deg) translateX(0)', opacity: '1' },
          '70%': { opacity: '1' },
          '100%': { transform: 'rotate(215deg) translateX(-500px)', opacity: '0' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.04)' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        marqueeReverse: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' }
        },
        gridFade: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.8' }
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '35%': { opacity: '1' },
          '100%': { transform: 'translateY(400%)', opacity: '0' }
        }
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms')({ strategy: 'class' })
  ]
}
