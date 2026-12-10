import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            keyword: ref(""),
            locked: ref("不可编辑")
        }
    }
})
