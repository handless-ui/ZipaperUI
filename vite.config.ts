import { defineConfig } from 'vite'
import HtmlTemplatePlugin from "./plugins/html-template-plugin"

export default defineConfig({
    server: {
        port: 20000,
        host: "0.0.0.0"
    },
    plugins: [
        HtmlTemplatePlugin()
    ],
    build: {
        rollupOptions: {
            external: ["zipaper"],
            output: {
                globals: {
                    zipaper: "Zipaper"
                }
            }
        },

        // 可以指定压缩工具terser, 需要安装后使用 npm i terser -D
        minify: false,

        // 是否生成 sourcemap 文件，方便debug
        sourcemap: true,

        // css 代码分割
        cssCodeSplit: true,

        lib: {
            entry: "./src/index.ts",
            name: "ZipaperUI",
            fileName: "zipaper-ui",

            // 输出常用的三种模块类型
            formats: ["es", "umd", "iife"]
        }
    }
});