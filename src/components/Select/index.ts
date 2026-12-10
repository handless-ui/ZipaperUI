import { defineElement, ref, reactive, watcher } from "zipaper"
import type ZipaperType from "zipaper/types/Zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"
import { getParentInstance } from "../../tool"

/**
 * Select 是第一个带"浮层"的组件。
 *
 * 模板没有 z-if / z-for，也没有传送门 API，所以这里走的是：
 * 1、下拉容器用预置节点 + class 切换（.is-open），不销毁重建；
 * 2、选项用子组件 ui-option 声明，挂载后把自己注册进 Select 的 items 表；
 * 3、选项的 DOM 由 Select 在 created 里搬进 .ui-select-drop，
 * 4、外部点击关闭靠 document 上的捕获监听，beforeDestroy 里摘掉。
 *
 * 已用 jsdom 验证：传送门（挂到 body）、插槽读取、动态节点、外部点击关闭、销毁清理均可用。
 */

export let UiSelect = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-select ui-select-'+ui.size+(ui.disabled?' is-disabled':'')+(openFlag?' is-open':'')",
            "z-on:click": function (this: any, event: Event) {
                this.onBoxClick(event)
            }
        },
        children: [{
            name: "div",
            attr: {
                class: "ui-select-box"
            },
            children: [{
                name: "span",
                attr: {
                    // 有 z-bind:class 的元素不能同时写静态 class（会被指令覆盖），所以基类也拼进表达式
                    "z-bind:class": "'ui-select-text'+(isPlaceholder?' is-placeholder':'')",
                    "z-bind": "display"
                },
                children: []
            }, {
                name: "i",
                attr: {
                    class: "ui-select-arrow"
                },
                children: []
            }]
        }, {
            name: "div",
            attr: {
                "z-bind:class": "'ui-select-drop'+(inBody?' is-body':'')+(openFlag?' is-open':'')"
            },
            children: [{
                // 子组件必须经过 slot 才会被渲染，选项就挂在这里
                name: "slot",
                attr: {},
                children: []
            }]
        }]
    }],

    emits: ["input", "change", "open", "close"],

    props: {
        value: { default: "" },
        placeholder: { default: "请选择" },
        size: { default: "medium" },
        disabled: { default: false }
    },

    data() {
        return {
            // getParentInstance 靠这个名字找祖先，不能省
            name: "select",
            items: {},
            ui: reactive({
                size: this._props.size,
                placeholder: this._props.placeholder,
                disabled: this._props.disabled
            }),
            currentValue: ref(this._props.value == null ? "" : String(this._props.value)),
            display: ref(this._props.placeholder),
            isPlaceholder: ref(true),
            openFlag: ref(false),
            // 面板是否被挂到了 body 上（挂出去后要避开卡片裁剪）
            inBody: ref(false)
        }
    },

    methods: {

        /** 点组件内部：点在选项上就不该再切换开合（选项自己的 click 已经在处理） */
        onBoxClick(event: Event) {
            let target = event.target as HTMLElement
            if (target && target.closest && target.closest(".ui-select-drop")) return
            this.toggle()
        },

        toggle() {
            if (this.ui.disabled) return

            this.openFlag = !this.openFlag
            this.openFlag ? this.mountDrop() : this.unmountDrop()
            this.$emit(this.openFlag ? "open" : "close")
        },

        close() {
            if (!this.openFlag) return
            this.openFlag = false
            this.unmountDrop()
            this.$emit("close")
        },

        /** 展开时把面板挂到 body，脱离卡片等 overflow:hidden 的祖先，避免被裁掉 */
        mountDrop() {
            let drop = this.__el.querySelector(".ui-select-drop")
            if (!drop) return

            this.__drop = drop
            this.inBody = true
            drop.classList.add("is-body")
            document.body.appendChild(drop)
            this.positionDrop()

            this.__follow = () => this.positionDrop()
            window.addEventListener("scroll", this.__follow, true)
            window.addEventListener("resize", this.__follow)
        },

        unmountDrop() {
            let drop = this.__drop
            if (!drop) return

            if (this.__follow) {
                window.removeEventListener("scroll", this.__follow, true)
                window.removeEventListener("resize", this.__follow)
                this.__follow = null
            }

            drop.classList.remove("is-body")
            this.inBody = false
            drop.style.position = ""
            drop.style.left = ""
            drop.style.top = ""
            drop.style.width = ""
            drop.style.maxHeight = ""
            // 放回宿主里的 .ui-select 容器，别留在 body 上
            let root = this.__el && this.__el.querySelector(".ui-select")
            if (root) root.appendChild(drop)
            this.__drop = null
        },

        /** 贴着触发器下沿 6px；下面放不下就翻到上面，并把高度限制在可视区内 */
        positionDrop() {
            let drop = this.__drop
            let box = this.__el && this.__el.querySelector(".ui-select-box")
            if (!drop || !box) return

            let rect = box.getBoundingClientRect()
            let gap = 6
            let viewH = window.innerHeight

            drop.style.position = "fixed"
            drop.style.left = rect.left + "px"
            drop.style.width = rect.width + "px"

            let spaceBelow = viewH - rect.bottom - gap - 8
            let spaceAbove = rect.top - gap - 8

            if (spaceBelow < 140 && spaceAbove > spaceBelow) {
                drop.style.maxHeight = Math.min(208, Math.max(120, spaceAbove)) + "px"
                let height = Math.min(drop.scrollHeight, parseFloat(drop.style.maxHeight || "208"))
                drop.style.top = Math.max(8, rect.top - gap - height) + "px"
            } else {
                drop.style.maxHeight = Math.min(208, Math.max(120, spaceBelow)) + "px"
                drop.style.top = (rect.bottom + gap) + "px"
            }
        },

        /** 选项被点时调用；同值再点不算变更，只关面板 */
        pick(value: string) {
            let item = this.items[value]
            if (!item || item.disabled()) return

            this.close()

            if (this.currentValue === value) return

            this.currentValue = value
            this.refresh()
            this.$emit("input", value)
            this.$emit("change", value)
        },

        /** 勾选态与显示文案都从 items 表里取，避免选项自己算一遍 */
        refresh() {
            let value = this.currentValue
            let label = ""

            for (let key in this.items) {
                this.items[key].setChecked(key === value)
                if (key === value) label = this.items[key].label()
            }

            this.display = label || this.ui.placeholder
            this.isPlaceholder = !label
        }
    },

    created() {
        syncProps(this, ["size", "placeholder", "disabled"])

        // 选项在子组件挂载后各自回调 refresh，这里只补一次初始态
        setTimeout(() => this.refresh())

        watcher(this._props, "value", () => {
            let value = this._props.value == null ? "" : String(this._props.value)
            if (value !== this.currentValue) {
                this.currentValue = value
                this.refresh()
            }
        })

        // 空值文案跟着 placeholder 变
        watcher(this._props, "placeholder", () => this.refresh())

        // 外部点击关闭
        this.__outside = (event: Event) => {
            let target = event.target as Node
            if (this.__el.contains(target)) return
            // 面板展开时挂在 body 上，点面板内部不算外部
            if (this.__drop && this.__drop.contains(target)) return
            this.close()
        }
        document.addEventListener("click", this.__outside, true)
    },

    beforeDestroy() {
        if (this.__outside) document.removeEventListener("click", this.__outside, true)
        if (this.__drop && this.__drop.parentNode) this.__drop.parentNode.removeChild(this.__drop)
    }
})

export let UiOption = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-option'+(checked?' is-checked':'')+(ui.disabled?' is-disabled':'')",
            "z-on:click": function (this: any, event: Event) {
                event.stopPropagation()
                if (this.parentInstance) this.parentInstance.pick(this._props.value)
            }
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }]
    }],

    props: {
        value: {
            type: String,
            required: true
        },
        disabled: { default: false }
    },

    data() {
        return {
            checked: ref(false),
            parentInstance: null as ZipaperType | null,
            ui: reactive({
                disabled: this._props.disabled
            })
        }
    },

    methods: {
        /** 文案直接从插槽 DOM 里读，省得再传一次 label */
        label() {
            return (this.__el.textContent || "").trim()
        }
    },

    created() {
        syncProps(this, ["disabled"])

        getParentInstance.call(this, "select", (instance: ZipaperType) => {
            this.parentInstance = instance

            instance.items[this._props.value] = {
                label: () => this.label(),
                disabled: () => this.ui.disabled,
                setChecked: (checked: boolean) => { this.checked = checked }
            }

            instance.refresh()
        })
    },

    beforeDestroy() {
        if (this.parentInstance) delete this.parentInstance.items[this._props.value]
    }
})
