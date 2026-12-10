import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            open: ref(false),
            sort: ref(false),
            picked: ref("—"),
            lastOpen: ref("—")
        }
    },
    methods: {
        onChange(event: any) {
            this.lastOpen = event.data ? "展开" : "收起"
        },
        onSelect(event: any) {
            this.picked = event.data.title
        }
    }
})
