module.exports = {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        ink: '#14161f',
        line: '#e6e9ef',
        butter: '#ffd66b',
        mint: '#19b394',
        coral: '#ff6f61',
      },
      boxShadow: {
        soft: '0 14px 40px rgba(20, 22, 31, .08)',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
