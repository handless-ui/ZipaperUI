import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            rowCount: 3,
            sortText: ref("未排序"),
            onSort: function (e: any) {
                let data = e.data || {}
                this.sortText = data.title + " / " + (data.order || "取消")
            }
        }
    }
})
