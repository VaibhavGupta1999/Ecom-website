/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Luxury Palette
        cream: '#F6F1E8',        // Warm Ivory — primary background
        ivory: '#EFE7D8',        // Card background
        'kesari-gold': '#C6A14A', // Antique Gold — primary accent
        'gold-dark': '#A8893A',   // Darker gold for hover states
        'gold-light': '#D4B565',  // Lighter gold for subtle accents
        charcoal: '#1C1A18',     // Royal Charcoal — dark backgrounds & headings
        'text-dark': '#2A2A2A',   // Primary text
        'text-light': '#6B6560',  // Secondary text
        'warm-brown': '#8B7D6B',  // Borders & muted accents
        'sage-green': '#B7C2B5',  // Sage Mist — success / nature accent
      },
      fontFamily: {
        playfair: ['"Playfair Display SC"', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(28, 26, 24, 0.05), 0 4px 6px -4px rgba(28, 26, 24, 0.03)',
        'luxury': '0 4px 25px -5px rgba(28, 26, 24, 0.08), 0 8px 10px -6px rgba(28, 26, 24, 0.04)',
        'luxury-lg': '0 10px 40px -10px rgba(28, 26, 24, 0.12), 0 4px 6px -4px rgba(28, 26, 24, 0.05)',
        'luxury-gold': '0 4px 25px -5px rgba(198, 161, 74, 0.15), 0 8px 10px -6px rgba(198, 161, 74, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'float': 'float 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
