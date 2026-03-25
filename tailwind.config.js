export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
      '3xl': '1920px',
      '4xl': '2100px',
      '5xl': '2700px',
    },
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        poppins: ['Poppins'],
      },
      colors: {
        primary: '#FFFFFF',
        secondary: '#000000',
        terceira: '#FF1616',
        verde: '#0d9f57',
        main: '#1c1c1c',
        dark: {
          primary: '#000000',
          secondary: '#ffffff',
          terceira: '#FF1616',
        },
      },
    },
  },
  plugins: [],
};
