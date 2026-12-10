import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            page: ref(2),
            small: ref(1),
            big: ref(1),
            empty: ref(1),
            last: ref("—")
        }
    },
    methods: {
        // z-model 已经把页码写进 page，这里只做额外记录
        onChange(event) {
            this.last = event.data
        }
    }
})
