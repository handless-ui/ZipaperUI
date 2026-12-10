import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            keyword: ref(""),
            result: ref("还没搜过")
        }
    },
    methods: {
        onSearch(event: any) {
            // 关键词在 event.data 上
            let keyword = event.data
            this.result = keyword ? "正在搜索：" + keyword : "关键词为空"
        }
    }
})
