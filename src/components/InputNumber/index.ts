import { defineElement, ref, reactive, watcher } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

/** 把数值压回 [min, max]，并按 precision 收敛小数位 */
function fixNumber(value: number, min: number, max: number, precision: number) {
    if (isNaN(value)) value = 0
    if (value < min) value = min
    if (value > max) value = max
    if (precision > -1) value = Number(value.toFixed(precision))

    // 浮点误差：0.1 + 0.2 会得到 0.30000000000000004
    return Number(value.toFixed(Math.max(precision, 6)))
}

export let UiInputNumber = defineElement({

    template: [{
        name: "span",
        attr: {
            "z-bind:class": "'ui-input-number'+(ui.disabled?' is-disabled':'')",
            "z-bind:aria-disabled": "ui.disabled?'true':'false'"
        },
        children: [{
            name: "button",
            attr: {
                class: "ui-input-number-btn ui-input-number-minus",
                "z-bind:type": "'button'",
                "z-bind:tabindex": "ui.disabled?'-1':'0'",
                "z-on:click": function (this: any) {
                    this.jump(-1)
                }
            },
            children: ["−"]
        }, {
            name: "input",
            attr: {
                class: "ui-input-number-inner",
                "z-bind:type": "'text'",
                "z-model": "innerValue",
                "z-on:input": function (this: any, event: Event) {
                    let el = event.target as HTMLInputElement
                    event.stopPropagation()

                    if (this.ui.disabled) {
                        el.value = this.innerValue
                        return
                    }
                    this.innerValue = el.value
                },
                "z-on:blur": function (this: any, event: Event) {
                    if (this.ui.disabled) return

                    // 失焦时把"半截输入""越界值"统一收敛
                    let value = fixNumber(parseFloat(this.innerValue), this.min, this.max, this.precision)
                    this.applyValue(value)
                    this.$emit("blur", event)
                },
                "z-on:keydown": function (this: any, event: KeyboardEvent) {
                    if (this.ui.disabled) return
                    if (event.key === "ArrowUp") {
                        event.preventDefault()
                        this.jump(1)
                    } else if (event.key === "ArrowDown") {
                        event.preventDefault()
                        this.jump(-1)
                    }
                }
            },
            children: []
        }, {
            name: "button",
            attr: {
                class: "ui-input-number-btn ui-input-number-plus",
                "z-bind:type": "'button'",
                "z-bind:tabindex": "ui.disabled?'-1':'0'",
                "z-on:click": function (this: any) {
                    this.jump(1)
                }
            },
            children: ["+"]
        }]
    }],

    emits: ["input", "blur"],

    props: {
        value: { default: 0 },
        min: { default: -Infinity },
        max: { default: Infinity },
        step: { default: 1 },
        precision: { default: -1 },
        disabled: { default: false }
    },

    data() {
        return {
            ui: reactive({
                disabled: this._props.disabled
            }),
            innerValue: ref(""),
            min: this._props.min,
            max: this._props.max,
            step: this._props.step,
            precision: this._props.precision
        }
    },

    methods: {

        /** 写值 + 同步输入框文本 + 抛 input */
        applyValue(value: number, silent?: boolean) {
            this.innerValue = String(value)
            if (!silent) this.$emit("input", value)
        },

        /** 按 step 加减一格 */
        jump(direction: number) {
            if (this.ui.disabled) return

            let current = parseFloat(this.innerValue)
            if (isNaN(current)) current = 0

            let value = fixNumber(current + direction * this.step, this.min, this.max, this.precision)
            if (value === fixNumber(current, this.min, this.max, this.precision)) {
                // 已经顶到边界，也要把半截输入纠正回来
                this.applyValue(value, true)
                return
            }
            this.applyValue(value)
        }
    },

    created() {
        syncProps(this, ["disabled"])
        this.applyValue(fixNumber(parseFloat(this._props.value), this.min, this.max, this.precision), true)

        watcher(this._props, "value", () => {
            let value = fixNumber(parseFloat(this._props.value), this.min, this.max, this.precision)
            if (this.innerValue !== String(value)) this.applyValue(value, true)
        })

        watcher(this._props, "min", () => { this.min = this._props.min })
        watcher(this._props, "max", () => { this.max = this._props.max })
        watcher(this._props, "step", () => { this.step = this._props.step })
        watcher(this._props, "precision", () => { this.precision = this._props.precision })
    }
})
