module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}","node_modules/flowbite/**/*.js",],
  theme: {
    extend: {
      screens: {
        "other": {'min': '768px', 'max':'1024px'}
      },
      colors: {
        "darkBg": '#1e293b'
      }
    },
  },
  plugins: ['flowbite/plugin'],
}
