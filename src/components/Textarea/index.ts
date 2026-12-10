import { defineElement, ref, reactive, watcher } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

export let UiTextarea = defineElement({

    template: [{
        name: "span",
        attr: {
            "z-bind:class": "'ui-textarea'+(ui.disabled?' is-disabled':'')"
        },
        children: [{
            name: "textarea",
            attr: {
                class: "ui-textarea-inner",
                "z-bind:rows": "ui.rows",
                "z-bind:placeholder": "ui.placeholder",
                "z-model": "innerValue",
                "z-on:input": function (this: any, event: Event) {
                    let el = event.target as HTMLTextAreaElement

                    // 原生 input 会冒泡到宿主，和组件的 input 事件撞名
                    event.stopPropagation()

                    if (this.ui.disabled) {
                        el.value = this.innerValue
                        return
                    }

                    let value = el.value
                    let max = Number(this.ui.maxlength)

                    // 截断放在这里做，避免把 maxlength=0 绑成"一个字符都不许输"
                    if (max > 0 && value.length > max) {
                        value = value.slice(0, max)
                        el.value = value
                    }

                    this.innerValue = value
                    this.updateCount()
                    this.$emit("input", value)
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
            name: "span",
            attr: {
                class: "ui-textarea-count",
                "z-show": "showCount",
                "z-bind": "countText"
            },
            children: []
        }]
    }],

    emits: ["input", "focus", "blur"],

    props: {
        value: { default: "" },
        placeholder: { default: "" },
        rows: { default: 3 },
        maxlength: { default: 0 },
        showcount: { default: false },
        disabled: { default: false }
    },

    data() {
        return {
            ui: reactive({
                rows: this._props.rows,
                placeholder: this._props.placeholder,
                maxlength: this._props.maxlength,
                showcount: this._props.showcount,
                disabled: this._props.disabled
            }),
            innerValue: ref(this._props.value == null ? "" : String(this._props.value)),
            showCount: ref(false),
            countText: ref("")
        }
    },

    methods: {
        updateCount() {
            let max = Number(this.ui.maxlength)
            this.showCount = !!this.ui.showcount
            this.countText = max > 0 ? this.innerValue.length + "/" + max : String(this.innerValue.length)
        }
    },

    created() {
        syncProps(this, ["rows", "placeholder", "maxlength", "showcount", "disabled"])
        this.updateCount()

        watcher(this._props, "value", () => {
            let value = this._props.value == null ? "" : String(this._props.value)

            if (value !== this.innerValue) {
                this.innerValue = value
                this.updateCount()
            }
        })

        watcher(this._props, "maxlength", () => this.updateCount())
        watcher(this._props, "showcount", () => this.updateCount())
    }
})
