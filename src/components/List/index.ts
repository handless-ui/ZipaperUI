import { defineElement, reactive } from "zipaper"
import "./index.scss"
import { syncProps, toBool } from "../../utils/props"

/**
 * 列表是一组"行"的容器，行由 ui-list-item 声明。
 * 行的文字都来自 props（不用插槽），这样同一行里可以同时有标题、描述和右侧箭头。
 */
export let UiList = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-list'+(ui.bordered?' is-bordered':'')"
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }]
    }],

    props: {
        bordered: { default: true }
    },

    data() {
        return {
            ui: reactive({
                bordered: toBool(this._props.bordered)
            })
        }
    },

    created() {
        syncProps(this, ["bordered"])
        this.ui.bordered = toBool(this._props.bordered)
    }
})

export let UiListItem = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-list-item'+(ui.clickable?' is-clickable':'')+(ui.divided?' is-divided':'')",
            "z-on:click": function (this: any, event: Event) {
                if (this.ui.disabled) return

                // 合成事件（$emit）本身要在宿主上派发，这里掐掉原生冒泡，免得宿主再数一次
                event.stopPropagation()
                this.$emit("click", {
                    title: this.ui.title,
                    description: this.ui.description
                })
            }
        },
        children: [{
            name: "div",
            attr: {
                class: "ui-list-main"
            },
            children: [{
                name: "div",
                attr: {
                    class: "ui-list-title",
                    "z-bind": "ui.title"
                },
                children: []
            }, {
                name: "div",
                attr: {
                    class: "ui-list-desc",
                    "z-show": "ui.description",
                    "z-bind": "ui.description"
                },
                children: []
            }]
        }, {
            name: "i",
            attr: {
                class: "ui-list-arrow",
                "z-show": "ui.arrow ? true : false"
            },
            children: []
        }]
    }],

    emits: ["click"],

    props: {
        title: { default: "" },
        description: { default: "" },
        arrow: { default: false },
        clickable: { default: false },
        divided: { default: true },
        disabled: { default: false }
    },

    data() {
        return {
            ui: reactive({
                title: this._props.title,
                description: this._props.description,
                arrow: toBool(this._props.arrow),
                clickable: toBool(this._props.clickable),
                divided: toBool(this._props.divided),
                disabled: toBool(this._props.disabled)
            })
        }
    },

    created() {
        syncProps(this, ["title", "description", "arrow", "clickable", "divided", "disabled"])
        normalizeBool(this, ["arrow", "clickable", "divided", "disabled"])
    }
})

/** 把布尔类 props 归一化后再写回 ui，避免 "false" 被当真 */
function normalizeBool(instance: any, keys: string[]) {
    for (let key of keys) instance.ui[key] = toBool(instance._props[key])
}
