import { defineElement, reactive, ref, watcher } from "zipaper"
import type ZipaperType from "zipaper/types/Zipaper"
import "./index.scss"
import { syncProps, toBool } from "../../utils/props"
import { getParentInstance } from "../../tool"

/**
 * 手风琴容器：只负责 accordion 语义 —— 某一项展开时把其它项关掉。
 * 面板本身管自己的 open 状态，容器不强推数据。
 */
export let UiCollapse = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-collapse'+(ui.accordion?' is-accordion':'')"
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }]
    }],

    props: {
        accordion: { default: false }
    },

    data() {
        return {
            // getParentInstance 靠这个 name 认出祖先容器
            name: "ui-collapse",
            ui: reactive({
                accordion: toBool(this._props.accordion)
            }),
            items: []
        }
    },

    methods: {

        register(item: any) {
            this.items.push(item)
        },

        unregister(item: any) {
            let index = this.items.indexOf(item)
            if (index > -1) this.items.splice(index, 1)
        },

        /** 某个面板展开后，把其余面板都收起来（只对 accordion 生效） */
        closeOthers(item: any) {
            if (!this.ui.accordion) return

            for (let i = 0; i < this.items.length; i++) {
                if (this.items[i] !== item) this.items[i].setOpen(false, true)
            }
        }
    },

    created() {
        syncProps(this, ["accordion"])
        this.ui.accordion = toBool(this._props.accordion)
    }
})

export let UiCollapseItem = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-collapse-item'+(ui.open?' is-open':'')+(ui.disabled?' is-disabled':'')"
        },
        children: [{
            name: "div",
            attr: {
                class: "ui-collapse-head",
                role: "button",
                "z-on:click": function (this: any, event: Event) { this.toggle(event) }
            },
            children: [{
                name: "div",
                attr: {
                    class: "ui-collapse-title",
                    "z-bind": "ui.title"
                },
                children: []
            }, {
                name: "i",
                attr: {
                    class: "ui-collapse-arrow"
                },
                children: []
            }]
        }, {
            name: "div",
            attr: {
                class: "ui-collapse-body",
                "z-show": "ui.open"
            },
            children: [{
                name: "slot",
                attr: {},
                children: []
            }]
        }]
    }],

    emits: ["change"],

    props: {
        title: { default: "" },
        open: { default: false },
        disabled: { default: false }
    },

    data() {
        return {
            ui: reactive({
                title: this._props.title,
                open: toBool(this._props.open),
                disabled: toBool(this._props.disabled)
            }),
            collapseInstance: null
        }
    },

    methods: {

        /** 外部（父容器的 accordion）调用，silent 时不再向外抛 change */
        setOpen(open: boolean, silent?: boolean) {
            if (this.ui.open === open) return

            this.ui.open = open
            if (!silent) this.$emit("change", { open, title: this.ui.title })
        },

        toggle(event: Event) {
            if (this.ui.disabled) return

            // 头部点击不往外冒，避免宿主上的 click 再收一次
            event.stopPropagation()

            let open = !this.ui.open
            this.ui.open = open
            this.$emit("change", { open, title: this.ui.title })

            if (open && this.collapseInstance) this.collapseInstance.closeOthers(this)
        }
    },

    created() {
        syncProps(this, ["title", "disabled"])

        watcher(this._props, "open", () => this.setOpen(toBool(this._props.open)))
        watcher(this._props, "disabled", () => { this.ui.disabled = toBool(this._props.disabled) })

        getParentInstance.call(this, "ui-collapse", (instance: ZipaperType) => {
            this.collapseInstance = instance
            instance.register(this)
        })
    },

    beforeDestroy() {
        this.collapseInstance?.unregister(this)
    }
})
