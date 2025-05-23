import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            vals: ref(["apple", "watermelon"])
        }
    },
    methods: {
        changeValue() {
            this.vals = ["apple"]
        }
    }
}) 