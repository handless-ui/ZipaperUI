import { defineElement, ref } from "zipaper"
import { toast } from "../../src/index"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            delay: ref(0)
        }
    },
    methods: {
        showInfo() {
            toast("已保存到草稿")
        },
        showSuccess() {
            toast("发布成功", { type: "success", title: "完成" })
        },
        // duration=0 表示不自动关，这里手动收一个
        showManual() {
            let handle = toast("正在上传…", { duration: 0 })
            setTimeout(() => handle.close(), 1200)
        }
    }
})
