/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F294A',
          dark: '#0A1C33',
          light: '#173A66',
        },
        cyanbrand: {
          DEFAULT: '#00A8E8',
          hover: '#2563EB',
        },
        telegram: '#26A5E4',
        whatsapp: '#25D366',
        surface: {
          white: '#FFFFFF',
          mist: '#F4F7FA',
        },
        ink: {
          primary: '#1E293B',
          muted: '#64748B',
        },
      },
      fontFamily: {
        heading: ['Montserrat', 'Noto Sans SC', 'system-ui', 'sans-serif'],
        body: ['Inter', 'Noto Sans SC', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
