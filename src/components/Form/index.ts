import { defineElement, ref, reactive, watcher } from "zipaper"
import type ZipaperType from "zipaper/types/Zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"
import { getParentInstance } from "../../tool"

/** 空值判定：null / undefined / 空串 / 空数组 都算没填 */
function isEmpty(value: any) {
    if (value == null) return true
    if (typeof value === "string") return value.trim() === ""
    if (Array.isArray(value)) return value.length === 0
    return false
}

/** 把可能来自 HTML 属性的字符串转成数字，非法值返回 NaN */
function toNumber(value: any) {
    if (value === "" || value == null) return NaN
    return Number(value)
}

export let UiForm = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-form'+(ui.labelwidth>0?'':' is-vertical')+' ui-form-label-'+ui.labelposition",
            "z-bind:style": "'--ui-form-label-width:'+ui.labelwidth+'px'"
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }]
    }],

    emits: ["validity"],

    props: {
        labelwidth: { default: 96 },
        labelposition: { default: "right" }
    },

    data() {
        return {
            // getParentInstance 靠这个 name 认出祖先表单
            name: "ui-form",
            ui: reactive({
                labelwidth: this._props.labelwidth,
                labelposition: this._props.labelposition
            }),
            items: {},
            valid: ref(true),
            invalidCount: ref(0)
        }
    },

    methods: {

        /** FormItem 挂载后把自己登记进来 */
        register(item: any) {
            this.items[item.__uniqueId] = { prop: item._props.prop || "", valid: true, message: "" }
        },

        unregister(item: any) {
            delete this.items[item.__uniqueId]
            this.updateState()
        },

        /** FormItem 每次校验完通知一次，这里统一出一份汇总 */
        refresh(item: any, valid: boolean, message: string) {
            this.items[item.__uniqueId] = {
                prop: item._props.prop || "",
                valid,
                message
            }
            this.updateState()
        },

        updateState() {
            let invalidCount = 0
            let errors: any = {}

            for (let key in this.items) {
                let item = this.items[key]
                if (!item.valid) {
                    invalidCount++
                    if (item.prop) errors[item.prop] = item.message
                }
            }

            this.invalidCount = invalidCount
            this.valid = invalidCount === 0
            this.$emit("validity", {
                valid: this.valid,
                invalidCount,
                errors
            })
        }
    },

    created() {
        syncProps(this, ["labelwidth", "labelposition"])
    }
})

export let UiFormItem = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-form-item ui-form-item-'+ui.labelposition+(ui.required?' is-required':'')+(errorText?' is-error':'')",
            "z-bind:style": "ui.labelwidth>0?'--ui-form-label-width:'+ui.labelwidth+'px':''"
        },
        children: [{
            name: "label",
            attr: {
                class: "ui-form-item-label",
                "z-show": "ui.label",
                "z-bind": "ui.label"
            },
            children: []
        }, {
            name: "div",
            attr: {
                class: "ui-form-item-control"
            },
            children: [{
                name: "slot",
                attr: {},
                children: []
            }, {
                name: "div",
                attr: {
                    class: "ui-form-item-error",
                    "z-show": "errorText",
                    "z-bind": "errorText"
                },
                children: []
            }]
        }]
    }],

    emits: ["validate"],

    props: {
        label: { default: "" },
        labelwidth: { default: "" },
        labelposition: { default: "" },
        prop: { default: "" },
        value: { default: "" },
        required: { default: false },
        pattern: { default: "" },
        minlength: { default: "" },
        maxlength: { default: "" },
        min: { default: "" },
        max: { default: "" },
        message: { default: "" }
    },

    data() {
        return {
            ui: reactive({
                label: this._props.label,
                labelwidth: this._props.labelwidth === "" ? "inherit" : this._props.labelwidth,
                labelposition: this._props.labelposition === "" ? "right" : this._props.labelposition,
                required: this._props.required
            }),
            errorText: ref(""),
            formInstance: null
        }
    },

    methods: {

        /** 按当前 props 校验一次，结果写进 DOM 并通知祖先表单 */
        check() {
            let value = this._props.value
            let message = ""

            if (this.ui.required && isEmpty(value)) {
                message = this._props.message || (this.ui.label ? this.ui.label + "不能为空" : "该项为必填项")
            } else if (!isEmpty(value)) {
                let text = Array.isArray(value) ? value.join(",") : String(value)

                let pattern = this._props.pattern
                if (!message && pattern) {
                    try {
                        if (!new RegExp(pattern).test(text)) message = this._props.message || "格式不正确"
                    } catch (error) {
                        // 非法正则不静默吞掉，直接当校验失败处理
                        message = "校验规则不是合法的正则"
                    }
                }

                let minlength = toNumber(this._props.minlength)
                if (!message && !isNaN(minlength) && text.length < minlength) {
                    message = this._props.message || "至少输入 " + minlength + " 个字符"
                }

                let maxlength = toNumber(this._props.maxlength)
                if (!message && !isNaN(maxlength) && text.length > maxlength) {
                    message = this._props.message || "最多输入 " + maxlength + " 个字符"
                }

                let min = toNumber(this._props.min)
                if (!message && !isNaN(min) && Number(value) < min) {
                    message = this._props.message || "不能小于 " + min
                }

                let max = toNumber(this._props.max)
                if (!message && !isNaN(max) && Number(value) > max) {
                    message = this._props.message || "不能大于 " + max
                }
            }

            this.errorText = message

            if (this.formInstance) {
                this.formInstance.refresh(this, !message, message)
            }
            this.$emit("validate", { prop: this._props.prop, valid: !message, message })
        },

        /** 清掉错误，不重新校验（业务提交成功后常这么用） */
        clearValidate() {
            this.errorText = ""
            if (this.formInstance) {
                this.formInstance.refresh(this, true, "")
            }
        }
    },

    created() {
        syncProps(this, ["label", "required"])

        watcher(this._props, "value", () => this.check())
        watcher(this._props, "required", () => this.check())
        watcher(this._props, "pattern", () => this.check())
        watcher(this._props, "minlength", () => this.check())
        watcher(this._props, "maxlength", () => this.check())
        watcher(this._props, "min", () => this.check())
        watcher(this._props, "max", () => this.check())
        watcher(this._props, "message", () => this.check())

        watcher(this._props, "label", () => {
            this.ui.label = this._props.label
            this.check()
        })
        watcher(this._props, "labelwidth", () => {
            this.ui.labelwidth = this._props.labelwidth === "" ? "inherit" : this._props.labelwidth
        })
        watcher(this._props, "labelposition", () => {
            this.ui.labelposition = this._props.labelposition === "" ? "right" : this._props.labelposition
        })

        this.check()

        // 登记到祖先表单，登记完再校验一次，保证汇总里有自己
        getParentInstance.call(this, "ui-form", (instance: ZipaperType) => {
            this.formInstance = instance
            instance.register(this)
            this.check()
        })
    },

    beforeDestroy() {
        this.formInstance?.unregister(this)
    }
})
