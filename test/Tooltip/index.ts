import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            text: ref("按住 Shift 可多选")
        }
    },
    methods: {
        // 演示"显示期间改内容 / 改方向"
        changeContent() {
            this.text = "内容已更新：现在支持 ⌘ + 点击"
        }
    }
})
