import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            total: ref(0),
            names: ref("")
        }
    },
    methods: {
        onFiles(event: any) {
            let files = event.data || []
            this.total = files.length
            this.names = files.map((file: any) => file.name).join("、")
        },
        onExceed(event: any) {
            this.names = event.data.rejected + " 超出上限，已忽略"
        }
    }
})
