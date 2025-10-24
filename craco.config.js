const path = require('path')
const CracoLessPlugin = require('craco-less');

const resolve = pathname => path.resolve(__dirname, pathname)

module.exports = {
  plugins: [
    {
      plugin: CracoLessPlugin,
      options: {
        cssLoaderOptions: {
          modules: {
            localIdentName: '[local]_[hash:base64:5]', // 这里的命名规则可以根据需要自定义
            javascriptEnable: true
          },
        },
      },
    },
  ],
  webpack: {
    alias: {
      "@": resolve("src"),
      "component": resolve("src/components"),
      "utils": resolve("src/utils"),
      "@mui/styled-engine": "@mui/styled-engine-sc"
    } 
  }
}

