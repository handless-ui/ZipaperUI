import { defineElement, ref } from "zipaper"
import { toast } from "../../src/index"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            open: ref(false),
            placement: ref("right")
        }
    },
    methods: {
        openRight() {
            this.placement = "right"
            this.open = true
        },
        openLeft() {
            this.placement = "left"
            this.open = true
        },
        onClose() {
            this.open = false
        },
        onOk() {
            this.open = false
            toast("筛选项已应用")
        }
    }
})
