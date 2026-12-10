import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            city: ref("nj"),
            message: ref("")
        }
    },
    methods: {
        onChange(event: any) {
            // 新值在 event.data 上
            this.message = "选中了：" + event.data
        }
    }
})
