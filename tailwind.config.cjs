/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'secondary': '#0f172a',
            },
            fontFamily: {
                'outfit': ['Outfit', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
