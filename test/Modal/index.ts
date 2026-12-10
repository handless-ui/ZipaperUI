import { defineElement, ref } from "zipaper"
import { toast } from "../../src/index"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            open: ref(false)
        }
    },
    methods: {
        openModal() {
            this.open = true
        },
        onClose() {
            this.open = false
        },
        onOk() {
            this.open = false
            toast("已删除", { type: "success" })
        }
    }
})
