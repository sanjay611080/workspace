import type { Config } from 'tailwindcss'

const config: Config = {
  // Ensure these paths match your actual folder structure
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // [cite: 16] Primary Color: HEX #4F46E5
        primary: {
          DEFAULT: '#4F46E5',
        },
        // [cite: 16] Secondary Color: HEX #1E1B4B
        secondary: {
          DEFAULT: '#1E1B4B',
        },
      },
    },
  },
  plugins: [],
}

export default config