// tailwind.config.ts
const config = {
  theme: {
    extend: {
      colors: {
        ethereal: {
          dark: '#050505',
          gold: '#D4AF37',
          azure: '#007FFF',
          glass: 'rgba(255, 255, 255, 0.03)',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'aurora': 'linear-gradient(215deg, #050505 0%, #0a192f 50%, #050505 100%)',
      },
      animation: {
        'slow-pulse': 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
}
export default config;