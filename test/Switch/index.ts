import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            val: ref(true)
        }
    },
    methods: {

    }
}) 