/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(222, 47%, 11%)',
        text: 'hsl(210, 40%, 98%)',
        error: 'hsl(0, 84%, 60%)',
        accent: 'hsl(142, 71%, 45%)',
        border: 'hsl(217, 33%, 25%)',
        nftEpic: 'hsl(271, 81%, 56%)',
        nftRare: 'hsl(221, 83%, 53%)',
        primary: 'hsl(221, 83%, 53%)',
        success: 'hsl(142, 71%, 45%)',
        surface: 'hsl(217, 33%, 17%)',
        warning: 'hsl(38, 92%, 50%)',
        nftCommon: 'hsl(0, 0%, 60%)',
        textMuted: 'hsl(215, 20%, 65%)',
        nftLegendary: 'hsl(45, 93%, 47%)',
        surfaceHover: 'hsl(217, 33%, 22%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(222, 47%, 8%, 0.5)',
        'glow': '0 0 24px hsla(221, 83%, 53%, 0.3)',
        'cardHover': '0 12px 32px hsla(222, 47%, 8%, 0.7)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-in': 'slideIn 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
        'scale-in': 'scaleIn 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}