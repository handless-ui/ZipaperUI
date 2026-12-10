import { defineElement } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            steps: 4
        }
    }
})
