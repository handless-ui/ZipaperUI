import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            volume: ref(40),
            level: ref(0)
        }
    }
})
