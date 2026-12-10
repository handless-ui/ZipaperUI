import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            removed: ref(false)
        }
    },
    methods: {
        remove() {
            this.removed = true
        }
    }
})
