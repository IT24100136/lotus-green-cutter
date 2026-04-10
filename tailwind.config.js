/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                lotusTeal: '#2AB7CA',
                lotusDark: '#333333',
                lotusGreen: '#228B22',
                lotusBg: '#F4F7F6',
            }
        },
    },
    plugins: [],
}