import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            rows: ref(3),
            animated: ref(true)
        }
    },
    methods: {
        more() {
            this.rows = this.rows >= 5 ? 2 : this.rows + 1
        },
        toggle() {
            this.animated = !this.animated
        }
    }
})
