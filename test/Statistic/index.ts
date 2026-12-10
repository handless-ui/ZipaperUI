import { defineElement, ref } from "zipaper"
import template from "./template.html"

export default defineElement({
    template,
    data() {
        return {
            online: ref(1024),
            price: ref(153.1),
            precision: ref(1)
        }
    },
    methods: {
        add() {
            this.online = this.online + 100
        },
        reset() {
            this.online = 0
        },
        toggle() {
            this.precision = this.precision === 1 ? 2 : 1
        }
    }
})
