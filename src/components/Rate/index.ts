import { defineElement, reactive, watcher } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

/**
 * Zipaper 的模板没有 z-for，所以星星是定量的静态节点：
 * 生成 10 颗，靠 count 控制显示几颗，超过 10 颗需要改这里。
 */
let MAX_COUNT = 10

let stars: any[] = []
for (let i = 0; i < MAX_COUNT; i++) {
    stars.push({
        name: "i",
        attr: {
            class: "ui-rate-item",
            "z-show": "ui.count>" + i,
            "z-bind:class": "'ui-rate-item'+(ui.value>" + i + "?' on':'')",
            "z-bind:aria-label": "'第 " + (i + 1) + " 星'",
            "z-on:click": function (this: any, event: Event) {
                event.stopPropagation()
                if (this.ui.disabled) return

                let next = i + 1

                // 点已选中的那颗：allowclear 时清空，否则保持原值
                if (this.ui.value === next && this.ui.allowclear) next = 0

                if (this.ui.value !== next) {
                    this.ui.value = next
                    this.$emit("input", next)
                }
            }
        },
        children: ["★"]
    })
}

export let UiRate = defineElement({

    template: [{
        name: "span",
        attr: {
            class: "ui-rate",
            "z-bind:class": "'ui-rate'+(ui.disabled?' is-disabled':'')",
            "z-bind:role": "'radiogroup'"
        },
        children: stars
    }],

    emits: ["input"],

    props: {
        value: { default: 0 },
        count: { default: 5 },
        disabled: { default: false },
        allowclear: { default: false }
    },

    data() {
        return {
            ui: reactive({
                value: Number(this._props.value) || 0,
                count: Number(this._props.count) || 5,
                disabled: this._props.disabled,
                allowclear: this._props.allowclear
            })
        }
    },

    created() {
        syncProps(this, ["disabled", "allowclear"])

        watcher(this._props, "value", () => {
            this.ui.value = Number(this._props.value) || 0
        })
        watcher(this._props, "count", () => {
            this.ui.count = Number(this._props.count) || 5
        })
    }
})
