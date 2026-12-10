import { defineElement, reactive, watcher } from "zipaper"
import type ZipaperType from "zipaper/types/Zipaper"
import "./index.scss"
import { syncProps, toBool } from "../../utils/props"
import { getParentInstance } from "../../tool"

/**
 * 下拉菜单：触发器 + 面板都长在宿主里面（不传送门），
 * 面板用绝对定位贴在触发器下方，点外部或按 Esc 收起。
 * 菜单项用 ui-dropdown-item，点了会自动收起并把 title 抛给宿主。
 */
export let UiDropdown = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-dropdown'+(ui.open?' is-open':'')+(ui.disabled?' is-disabled':'')"
        },
        children: [{
            name: "button",
            attr: {
                class: "ui-dropdown-trigger",
                type: "button",
                "z-on:click": function (this: any, event: Event) { this.toggle(event) }
            },
            children: [{
                name: "span",
                attr: {
                    class: "ui-dropdown-text",
                    "z-bind": "ui.text"
                },
                children: []
            }, {
                name: "i",
                attr: {
                    class: "ui-dropdown-arrow"
                },
                children: []
            }]
        }, {
            name: "div",
            attr: {
                class: "ui-dropdown-menu",
                role: "menu",
                "z-show": "ui.open"
            },
            children: [{
                name: "slot",
                attr: {},
                children: []
            }]
        }]
    }],

    emits: ["input", "change", "select"],

    props: {
        text: { default: "" },
        value: { default: false },
        disabled: { default: false }
    },

    data() {
        return {
            name: "ui-dropdown",
            ui: reactive({
                text: this._props.text,
                open: toBool(this._props.value),
                disabled: toBool(this._props.disabled)
            })
        }
    },

    methods: {

        toggle(event: Event) {
            if (this.ui.disabled) return

            // 触发器点击不往外冒，避免外部点击监听立刻又把它收起来
            event.stopPropagation()
            this.setOpen(!this.ui.open)
        },

        setOpen(open: boolean) {
            if (this.ui.open === open) return

            this.ui.open = open
            this.$emit("input", open)
            this.$emit("change", open)
        },

        /** 由 ui-dropdown-item 调用：选项被点了，收起并抛出选项标题 */
        onItemSelect(title: string) {
            this.setOpen(false)
            this.$emit("select", { title })
        }
    },

    created() {
        syncProps(this, ["text", "disabled"])

        watcher(this._props, "value", () => {
            this.ui.open = toBool(this._props.value)
        })

        watcher(this._props, "disabled", () => {
            this.ui.disabled = toBool(this._props.disabled)
        })

        // 点外部收起（捕获阶段，连 stopPropagation 的内部按钮也能收到）
        this.__outside = (event: Event) => {
            if (this.__el.contains(event.target as Node)) return
            this.setOpen(false)
        }
        document.addEventListener("click", this.__outside, true)

        this.__esc = (event: KeyboardEvent) => {
            if (event.key === "Escape") this.setOpen(false)
        }
        document.addEventListener("keydown", this.__esc)
    },

    beforeDestroy() {
        document.removeEventListener("click", this.__outside, true)
        document.removeEventListener("keydown", this.__esc)
    }
})

export let UiDropdownItem = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-dropdown-item'+(ui.disabled?' is-disabled':'')",
            role: "menuitem",
            "z-on:click": function (this: any, event: Event) { this.select(event) }
        },
        children: [{
            name: "span",
            attr: {
                class: "ui-dropdown-item-title",
                "z-bind": "ui.title"
            },
            children: []
        }, {
            name: "div",
            attr: {
                class: "ui-dropdown-item-body",
                "z-show": "ui.hasBody"
            },
            children: [{
                name: "slot",
                attr: {},
                children: []
            }]
        }]
    }],

    props: {
        title: { default: "" },
        disabled: { default: false }
    },

    data() {
        return {
            ui: reactive({
                title: this._props.title,
                disabled: toBool(this._props.disabled),
                hasBody: false
            }),
            dropdownInstance: null
        }
    },

    methods: {

        select(event: Event) {
            if (this.ui.disabled) return
            event.stopPropagation()

            if (this.dropdownInstance) this.dropdownInstance.onItemSelect(this.ui.title)
        }
    },

    created() {
        syncProps(this, ["title", "disabled"])

        watcher(this._props, "disabled", () => {
            this.ui.disabled = toBool(this._props.disabled)
        })

        // 插槽里有内容才显示副标题区域（空插槽不占位）
        setTimeout(() => {
            let slot = this.__el && this.__el.querySelector("slot")
            if (!slot) return

            let nodes = slot.childNodes || []
            for (let i = 0; i < nodes.length; i++) {
                let node: any = nodes[i]
                if (node.nodeType === 1 || (node.nodeType === 3 && String(node.textContent).trim())) {
                    this.ui.hasBody = true
                    return
                }
            }
            this.ui.hasBody = false
        }, 0)

        getParentInstance.call(this, "ui-dropdown", (instance: ZipaperType) => {
            this.dropdownInstance = instance
        })
    }
})
