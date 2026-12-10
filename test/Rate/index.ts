import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            score: ref(0),
            ten: ref(0)
        }
    }
})
