// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         // PROFESSIONAL LIGHT THEME PALETTE
//         brand: {
//           600: '#4f46e5', // Electric Indigo (Primary)
//           700: '#4338ca', // Darker Indigo (Hover)
//         },
//         dark: {
//           900: '#0f172a', // Deep Slate (Headings)
//           800: '#1e293b', // Secondary Text
//           100: '#f1f5f9', // Light Gray Backgrounds
//         }
//       },
//       fontFamily: {
//         sans: ['Inter', 'system-ui', 'sans-serif'],
//       },
//       boxShadow: {
//         'soft': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
//         'glow': '0 0 20px rgba(79, 70, 229, 0.3)',
//       }
//     },
//   },
//   plugins: [],
// }

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // THE KILLER SCARLET PALETTE
        scarlet: {
          400: '#fb7185', // Light/Glow
          500: '#f43f5e', // Primary Red
          600: '#e11d48', // Hover Red
          900: '#881337', // Deep Background Red
        },
        void: {
          900: '#050505', // Pure Black
          800: '#0a0a0a', // Off Black
          700: '#171717', // Card BG
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace'], // For that "dev" feel
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}