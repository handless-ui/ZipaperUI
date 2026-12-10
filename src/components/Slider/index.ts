import { defineElement, ref, reactive, watcher } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

export let UiSlider = defineElement({

    template: [{
        name: "span",
        attr: {
            "z-bind:class": "'ui-slider'+(ui.disabled?' is-disabled':'')"
        },
        children: [{
            name: "input",
            attr: {
                class: "ui-slider-inner",
                "z-bind:type": "'range'",
                "z-bind:min": "ui.min",
                "z-bind:max": "ui.max",
                "z-bind:step": "ui.step",
                "z-model": "innerValue",
                "z-on:input": function (this: any, event: Event) {
                    let el = event.target as HTMLInputElement
                    event.stopPropagation()

                    if (this.ui.disabled) {
                        el.value = this.innerValue
                        return
                    }

                    this.innerValue = el.value
                    this.$emit("input", Number(el.value))
                }
            },
            children: []
        }]
    }],

    emits: ["input"],

    props: {
        value: { default: 0 },
        min: { default: 0 },
        max: { default: 100 },
        step: { default: 1 },
        disabled: { default: false }
    },

    data() {
        return {
            ui: reactive({
                min: this._props.min,
                max: this._props.max,
                step: this._props.step,
                disabled: this._props.disabled
            }),
            innerValue: ref(String(this._props.value == null ? 0 : this._props.value))
        }
    },

    created() {
        syncProps(this, ["min", "max", "step", "disabled"])

        watcher(this._props, "value", () => {
            let value = String(this._props.value == null ? 0 : this._props.value)

            if (value !== this.innerValue) this.innerValue = value
        })
    }
})
