import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            name: ref(""),
            mail: ref(""),
            age: ref(20),
            state: ref("待填写"),
            errorText: ref("")
        }
    },
    methods: {
        onValidity(event: any) {
            // z-on 回调拿到的是原生 Event，组件数据在 event.data 上
            let result = event.data

            this.state = result.valid ? "全部通过" : "还有 " + result.invalidCount + " 项不合法"

            let keys = []
            for (let key in result.errors) keys.push(key + "：" + result.errors[key])
            this.errorText = keys.join("；")
        }
    }
})
