import { defineElement, watcher, ref } from "zipaper"
import "./index.scss"
import { getParentInstance } from "../../tool"
import type ZipaperType from "zipaper/types/Zipaper"

export let UiRadioGroup = defineElement({
    template: [{
        name: "div",
        attr: {
            class: "ui-radio-group"
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }]
    }],
    emits: ["input"],
    props: {
        value: {
            default: []
        }
    },
    data() {
        return {
            name: "RadioGroup",
            childsAction: [],
            modelValue: this._props.value
        }
    },
    methods: {
        updateClass() {
            for (let key in this.childsAction) {
                if (this.childsAction[key]) {
                    this.childsAction[key](key === this.modelValue)
                }
            }
        },
        updateModel(newValue: string) {
            this.modelValue = newValue

            this.updateClass()
            this.$emit("input", this.modelValue)
        }
    },
    created() {
        watcher(this._props, "value", () => {
            this.modelValue = this._props.value
            this.updateClass()
        })
        setTimeout(() => {
            this.updateClass()
        })
    }
})

export let UiRadio = defineElement({
    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-radio '+(isChecked?'checked':'unchecked')",
            "z-on:click": function () {
                this.parentInstance?.updateModel(this._props.value)
            }
        },
        children: [{
            name: "span",
            attr: {
                class: "ui-radio-icon"
            },
            children: []
        }, {
            name: "slot",
            attr: {},
            children: []
        }]
    }],
    props: {
        value: {
            type: String,
            required: true
        }
    },
    data() {
        return {
            isChecked: ref(false),
            parentInstance: null
        }
    },
    created() {
        getParentInstance.call(this, "RadioGroup", (instance: ZipaperType) => {
            this.parentInstance = instance
            instance.childsAction[this._props.value] = (_isChecked: boolean) => {
                this.isChecked = _isChecked
            }
        })
    },
    beforeDestroy() {
        delete this.parentInstance?.childsAction[this._props.value]
    }
})