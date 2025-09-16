// Importamos o plugin no topo do ficheiro
import lineClamp from '@tailwindcss/line-clamp';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Não se esqueça de adicionar esta linha para o dark mode
  theme: {
    extend: {},
  },
  // Adicionamos a variável do plugin ao array
  plugins: [
    lineClamp,
  ],
}