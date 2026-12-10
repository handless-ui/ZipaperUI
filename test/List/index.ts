import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            last: ref("—"),
            count: ref(0)
        }
    },
    methods: {
        // 组件 $emit 的 click 里带了行数据，取 event.data
        pick(event) {
            this.last = event.data.title
            this.count = this.count + 1
        }
    }
})
