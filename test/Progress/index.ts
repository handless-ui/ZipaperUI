import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            percent: ref(30)
        }
    },
    methods: {
        // 每点一次推进 10%，到 100 回到 0
        step() {
            this.percent = this.percent >= 100 ? 0 : this.percent + 10
        }
    }
})
