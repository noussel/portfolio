// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'brand-bg': '#050505',
        'brand-gold': '#d4af37',
        'brand-gold-light': '#f7db90',
        'brand-burgundy': '#6d0019',
      },
      keyframes: {
        // Animation du logo (flottement)
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        // Animation du titre principal (dégradé bougeant)
        sweep: {
          '0%': { backgroundPosition: '300% 0' },
          '100%': { backgroundPosition: '-300% 0' },
        },
        // Animation du sous-titre de profession
        professionGlow: {
          '0%': { 
            opacity: '0.75', 
            textShadow: '0 0 5px rgba(212, 175, 55, 0.08)' 
          },
          '100%': { 
            opacity: '1', 
            textShadow: '0 0 15px rgba(212, 175, 55, 0.25)' 
          },
        },
        // Animation de la phrase de fin (effet lumineux changeant)
        glow: {
          '0%': { textShadow: '0 0 10px #ffb429' },
          '100%': { 
            textShadow: '0 0 20px #6b0909, 0 0 40px #f5b134, 0 0 60px #490d0d' 
          },
        },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        sweep: 'sweep 10s linear infinite',
        'profession-glow': 'professionGlow 4s ease-in-out infinite alternate',
        glow: 'glow 2s ease-in-out infinite alternate',
      },
    },
  },
};