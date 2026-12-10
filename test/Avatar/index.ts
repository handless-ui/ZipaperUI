import { defineElement, ref } from "zipaper"
import template from "./template.html"

/* 内联 SVG 当头像图，示例不依赖外网资源 */
let svg = '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#5b8cff"/><stop offset="1" stop-color="#a06bff"/>' +
    '</linearGradient></defs>' +
    '<rect width="80" height="80" fill="url(#g)"/>' +
    '<text x="40" y="51" font-size="30" fill="#ffffff" text-anchor="middle" font-family="Helvetica, Arial">Z</text>' +
    '</svg>'

let names = ["张三", "李四", "zipaper ui", "王小明"]
let index = 0

export default defineElement({
    template,
    data() {
        return {
            photo: ref("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg)),
            text: ref(names[0])
        }
    },
    methods: {
        next() {
            index = (index + 1) % names.length
            this.text = names[index]
        }
    }
})
