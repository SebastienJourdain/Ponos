/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './resources/**/*.blade.php',
    './resources/**/*.jsx',
    './resources/**/*.js',
  ],
  theme: {
    extend: {
      fontFamily: {

        heading: ['Aclonica', 'serif'],
        body: ['Outfit', 'monospace'],
      },
      colors: {
        'orange': '#EB6534',
        'violet': '#9FA0C3',
        'fond': '#D9D9D9',
        'gris': '#485665',
        'noir': '#1E3231',
        'rouge': '#EB3434',
        'vert': '#2FAA37',
      },
    },
  },
  plugins: [],
}
