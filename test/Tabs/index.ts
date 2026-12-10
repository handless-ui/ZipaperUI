import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            tab: ref(0),
            tab2: ref(1),
            last: ref("—")
        }
    },
    methods: {
        onTab(event: any) {
            this.last = event.data
        }
    }
})
