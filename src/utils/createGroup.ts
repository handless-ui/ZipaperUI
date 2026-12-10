import { defineElement, ref, watcher } from "zipaper"
import type ZipaperType from "zipaper/types/Zipaper"
import { getParentInstance } from "../tool"

/**
 * 分组型组件（Radio / Check / Segmented 等）的公共工厂。
 *
 * 原来 Radio 与 Check 两份实现几乎逐字重复，区别只在"单选还是多选"。
 * 这里把重复部分收进 createGroup，产出一对 Group / Item 组件；
 * 对外标签、绑定值类型和 DOM class 都不变。
 */

export interface GroupConfig {

    /** single：互斥选一个，值类型 string；multiple：可选多个，值类型 string[] */
    mode: "single" | "multiple"

    /** Group 实例的 name，Item 靠它找祖先 */
    name: string

    /** Group 根元素的 class，如 ui-radio-group */
    groupClass: string

    /** Item 根元素的 class，如 ui-radio */
    itemClass: string

    /** Item 图标的 class，如 ui-radio-icon；不传则不渲染图标（Segmented 这类按钮式分组） */
    iconClass?: string
}

/** 把外部传进来的值归一化，避免 null / 类型不一致直接进到渲染里 */
function normalizeValue(value: any, mode: "single" | "multiple") {
    if (mode === "multiple") {
        return Array.isArray(value) ? value.map((item) => String(item)) : (value == null || value === "" ? [] : [String(value)])
    }
    return value == null ? "" : String(value)
}

/** 判断某个 item 的值当前是否被选中 */
function hasValue(current: any, value: string, mode: "single" | "multiple") {
    if (mode === "multiple") return (current as string[]).indexOf(value) > -1
    return current === value
}

/** 算出点击后的新值：单选直接替换，多选增删（返回新数组，不改原数组） */
function nextValue(current: any, value: string, mode: "single" | "multiple") {
    if (mode === "multiple") {
        let list: string[] = (current as string[]).slice()
        let index = list.indexOf(value)
        if (index > -1) list.splice(index, 1)
        else list.push(value)
        return list
    }
    return value
}

export function createGroup(config: GroupConfig) {

    let Group = defineElement({

        template: [{
            name: "div",
            attr: {
                class: config.groupClass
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
                default: config.mode === "multiple" ? [] : ""
            }
        },

        data() {
            return {
                name: config.name,
                childsAction: {},
                currentValue: normalizeValue(this._props.value, config.mode)
            }
        },

        methods: {
            updateClass() {
                for (let key in this.childsAction) {
                    if (this.childsAction[key]) {
                        this.childsAction[key](hasValue(this.currentValue, key, config.mode))
                    }
                }
            },
            updateModel(newValue: string) {
                this.currentValue = nextValue(this.currentValue, newValue, config.mode)

                this.updateClass()
                this.$emit("input", this.currentValue)
            }
        },

        created() {
            watcher(this._props, "value", () => {
                this.currentValue = normalizeValue(this._props.value, config.mode)
                this.updateClass()
            })

            // Item 挂载后会自己注册进来，这里再广播一次初始状态
            setTimeout(() => {
                this.updateClass()
            })
        }
    })

    let itemChildren: any[] = []

    // Segmented 这类按钮式分组不需要前置图标
    if (config.iconClass) {
        itemChildren.push({
            name: "span",
            attr: {
                class: config.iconClass
            },
            children: []
        })
    }
    itemChildren.push({
        name: "slot",
        attr: {},
        children: []
    })

    let Item = defineElement({

        template: [{
            name: "div",
            attr: {
                "z-bind:class": "'" + config.itemClass + " '+(isChecked?'checked':'unchecked')",
                "z-on:click": function (this: ZipaperType) {
                    this.parentInstance?.updateModel(this._props.value)
                }
            },
            children: itemChildren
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
            getParentInstance.call(this, config.name, (instance: ZipaperType) => {
                this.parentInstance = instance
                instance.childsAction[this._props.value] = (checked: boolean) => {
                    this.isChecked = checked
                }
            })
        },

        beforeDestroy() {
            delete this.parentInstance?.childsAction[this._props.value]
        }
    })

    return { Group, Item }
}
