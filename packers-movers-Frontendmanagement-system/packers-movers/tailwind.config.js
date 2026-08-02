/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef2f7',
          100: '#d6e0ec',
          200: '#adc1d9',
          300: '#84a2c6',
          400: '#5b83b3',
          500: '#3a638f',
          600: '#294a6d',
          700: '#1c3450',
          800: '#14243a',
          900: '#0d1826',
        },
        amber: {
          50: '#fff8e6',
          100: '#ffedb8',
          200: '#ffe08a',
          300: '#ffd35c',
          400: '#f9c443',
          500: '#f4a300',
          600: '#cf8a00',
          700: '#a86e00',
          800: '#7a5000',
          900: '#4d3200',
        },
        teal: {
          50: '#e9f6f4',
          100: '#c7e8e3',
          200: '#a1d9d0',
          300: '#78c9bd',
          400: '#4fb8a8',
          500: '#2a9d8f',
          600: '#227f74',
          700: '#1a615a',
          800: '#124440',
          900: '#0b2926',
        },
        paper: {
          DEFAULT: '#f7f5f0',
          dim: '#efebe2',
        },
        ink: '#1b1f23',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'route-dash': 'repeating-linear-gradient(to bottom, #294a6d 0, #294a6d 8px, transparent 8px, transparent 16px)',
      },
    },
  },
  plugins: [],
}
