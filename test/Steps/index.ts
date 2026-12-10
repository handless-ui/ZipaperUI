import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return { step: ref(1) }
    },
    methods: {
        prev() {
            if (this.step > 0) this.step = this.step - 1
        },
        next() {
            if (this.step < 3) this.step = this.step + 1
        }
    }
})
