import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return { last: ref("—") }
    },
    methods: {
        onChange(event) {
            this.last = (event.data.open ? "展开 " : "收起 ") + event.data.title
        }
    }
})
