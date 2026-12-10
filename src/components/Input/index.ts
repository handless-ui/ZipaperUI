import { defineElement, ref, reactive, watcher } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

export let UiInput = defineElement({

    template: [{
        name: "span",
        attr: {
            "z-bind:class": "'ui-input ui-input-'+ui.size+(ui.disabled?' is-disabled':'')"
        },
        children: [{
            name: "input",
            attr: {
                class: "ui-input-inner",
                "z-bind:type": "ui.type",
                "z-bind:placeholder": "ui.placeholder",

                /* 必须用 z-model：z-bind:value 只会改 value 属性，
                   用户输入过的 input 有 dirty value 标记，属性改了也不显示 */
                "z-model": "innerValue",
                "z-on:input": function (this: any, event: Event) {
                    let el = event.target as HTMLInputElement

                    // 原生 input 事件会冒泡到宿主，和组件自己的 input 事件撞名，必须截断
                    event.stopPropagation()

                    // 禁用态只是视觉 + 拦截，值保持原样
                    if (this.ui.disabled) {
                        el.value = this.innerValue
                        return
                    }

                    this.innerValue = el.value
                    this.updateClear()
                    this.$emit("input", this.innerValue)
                },
                "z-on:focus": function (this: any, event: Event) {
                    this.$emit("focus", event)
                },
                "z-on:blur": function (this: any, event: Event) {
                    this.$emit("blur", event)
                }
            },
            children: []
        }, {
            name: "i",
            attr: {
                class: "ui-input-clear",
                "z-show": "showClear",
                "z-on:click": function (this: any) {
                    this.innerValue = ""
                    this.updateClear()
                    this.$emit("input", "")
                    this.$emit("clear")
                }
            },
            children: ["×"]
        }]
    }],

    emits: ["input", "focus", "blur", "clear"],

    props: {
        value: { default: "" },
        placeholder: { default: "" },
        type: { default: "text" },
        size: { default: "medium" },
        clearable: { default: false },
        disabled: { default: false }
    },

    data() {
        return {
            ui: reactive({
                type: this._props.type,
                size: this._props.size,
                placeholder: this._props.placeholder,
                clearable: this._props.clearable,
                disabled: this._props.disabled
            }),
            innerValue: ref(this._props.value == null ? "" : String(this._props.value)),
            showClear: ref(false)
        }
    },

    methods: {
        updateClear() {
            this.showClear = !!(this.ui.clearable && this.innerValue !== "" && !this.ui.disabled)
        }
    },

    created() {
        syncProps(this, ["type", "size", "placeholder", "clearable", "disabled"])
        this.updateClear()

        watcher(this._props, "value", () => {
            let value = this._props.value == null ? "" : String(this._props.value)

            // 只有真的不同才回写，避免打断输入
            if (value !== this.innerValue) {
                this.innerValue = value
                this.updateClear()
            }
        })

        // 清空按钮的显隐跟着 clearable / disabled 变
        watcher(this._props, "clearable", () => this.updateClear())
        watcher(this._props, "disabled", () => this.updateClear())
    }
})
