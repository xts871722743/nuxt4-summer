/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,vue}",        // 必须包含app目录
    "./components/**/*.{js,ts,vue}", // 组件目录不可遗漏
    "./pages/**/*.{js,ts,vue}"       // Pages目录（如使用）
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require("daisyui"),              // DaisyUI必须作为Tailwind插件
    // 其他插件应放在DaisyUI之后
  ],
  // DaisyUI配置应直接写在tailwind.config中
  daisyui: {
    themes: ["light", "dark"],       // 显式声明使用的主题
  }
}