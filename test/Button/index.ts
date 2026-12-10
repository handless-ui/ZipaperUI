import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            count: ref(0)
        }
    },
    methods: {
        add() {
            this.count++
        }
    }
})
