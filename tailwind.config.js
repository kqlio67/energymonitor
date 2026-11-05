/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./frontend/**/*.{html,js}"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      animation: {
        'float': 'float 8s ease-in-out infinite',
        'float-delayed': 'float 8s ease-in-out 3s infinite',
        'gradient': 'gradient 6s ease infinite',
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'scale-in': 'scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        float: { '0%, 100%': { transform: 'translateY(0) scale(1)' }, '50%': { transform: 'translateY(-20px) scale(1.02)' } },
        gradient: { '0%, 100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
        shimmer: { '0%': { opacity: 0.5 }, '50%': { opacity: 1 }, '100%': { opacity: 0.5 } },
        scaleIn: { from: { opacity: 0, transform: 'scale(0.95)' }, to: { opacity: 1, transform: 'scale(1)' } },
      }
    }
  },
  safelist: [
    'glow-green', 'glow-red', 'glow-orange',
    'bg-emerald-500', 'bg-red-500', 'bg-amber-400', 'bg-yellow-400',
    'bg-emerald-100', 'bg-red-100', 'bg-amber-100', 'bg-orange-100', 'bg-slate-100',
    'dark:bg-emerald-900/30', 'dark:bg-red-900/30', 'dark:bg-amber-900/30', 'dark:bg-orange-900/30', 'dark:bg-slate-800',
    'text-emerald-500', 'text-red-500', 'text-amber-500', 'text-orange-500', 'text-slate-400',
    'text-emerald-700', 'text-red-700', 'text-amber-700', 'text-orange-700',
    'dark:text-emerald-400', 'dark:text-red-400', 'dark:text-amber-400', 'dark:text-orange-400',
    'border-emerald-200/60', 'border-red-200/60', 'border-amber-200/60', 'border-orange-200/60',
    'dark:border-emerald-500/20', 'dark:border-red-500/20', 'dark:border-amber-500/20', 'dark:border-orange-500/20',
    'ring-emerald-200/60', 'ring-red-200/60', 'ring-amber-200/60', 'ring-orange-200/60',
    'dark:ring-emerald-500/20', 'dark:ring-red-500/20', 'dark:ring-amber-500/20', 'dark:ring-orange-500/20',
    'animate-spin'
  ],
  plugins: [],
}
