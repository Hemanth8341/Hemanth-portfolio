/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                // Deep Blood Red & Obsidian Black Palette
                'blood-black': '#030305',        // Pitch Black Base Background
                'blood-dark': '#0b0910',         // Dark Obsidian Container Base
                'blood-card': '#120e1a',         // Deep Maroon Card Base
                'blood-maroon': '#800020',       // Rich Maroon Accent
                'blood-darkred': '#991b1b',      // Dark Crimson Accent
                'blood-red': '#ff003c',          // Vivid Neon Blood Red Accent
                'blood-crimson': '#dc2626',      // Deep Scarlet Accent
                'blood-ruby': '#f43f5e',         // Vibrant Ruby Accent
                'blood-border': 'rgba(220, 38, 38, 0.35)', // Blood Red Border

                // Legacy & Alias Compatibility Tokens
                'spider-red': '#ff003c',
                'spider-ruby': '#f43f5e',
                'spider-maroon': '#800020',
                'spider-dark': '#0b0910',

                primary: '#ff003c',
                'primary-light': '#f43f5e',
                secondary: '#ff003c',
            },
            fontFamily: {
                sans: ['Outfit', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
                mono: ['Fira Code', 'JetBrains Mono', 'Consolas', 'monospace'],
            },
            boxShadow: {
                'blood-glow': '0 0 30px -5px rgba(255, 0, 60, 0.45)',
                'blood-lg': '0 0 50px -10px rgba(153, 27, 27, 0.6)',
                'blood-sm': '0 0 15px -3px rgba(220, 38, 38, 0.4)',
                'card-blood': '0 10px 30px -10px rgba(255, 0, 60, 0.2)',
            },
            animation: {
                'blood-pulse': 'bloodPulse 3s ease-in-out infinite',
                'glow-fade': 'glowFade 2s ease-in-out infinite alternate',
            },
            keyframes: {
                bloodPulse: {
                    '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
                    '50%': { opacity: '0.85', transform: 'scale(1.04)' },
                },
                glowFade: {
                    '0%': { boxShadow: '0 0 15px rgba(255, 0, 60, 0.3)' },
                    '100%': { boxShadow: '0 0 35px rgba(255, 0, 60, 0.7)' },
                }
            }
        },
    },
    plugins: [],
}
