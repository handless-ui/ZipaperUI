import { defineElement, reactive } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

/**
 * Drawer 和 Modal 是同一个遮罩思路，区别只有：面板贴边、纵向撑满、动画从侧向滑入。
 * 动画 keyframes 直接复用 Modal 里的 ui-slide-in-right / left，避免两份重复定义。
 */
export let UiDrawer = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-drawer-mask ui-drawer-'+ui.placement+(ui.maskclosable?' is-maskclosable':'')",
            "z-on:click": function (this: any, event: Event) {
                this.onMaskClick(event)
            }
        },
        children: [{
            name: "div",
            attr: {
                "z-bind:class": "'ui-drawer ui-drawer-'+ui.placement",
                "z-bind:style": "'width:'+ui.width+'px'",
                "z-on:click": function (event: Event) {
                    event.stopPropagation()
                }
            },
            children: [{
                name: "div",
                attr: {
                    class: "ui-drawer-head"
                },
                children: [{
                    name: "span",
                    attr: {
                        class: "ui-drawer-title",
                        "z-bind": "ui.title"
                    },
                    children: []
                }, {
                    name: "i",
                    attr: {
                        class: "ui-drawer-close",
                        "z-show": "ui.closable",
                        "z-on:click": function (this: any) {
                            this.close()
                        }
                    },
                    children: ["×"]
                }]
            }, {
                name: "div",
                attr: {
                    class: "ui-drawer-body"
                },
                children: [{
                    name: "slot",
                    attr: {},
                    children: []
                }]
            }, {
                name: "div",
                attr: {
                    class: "ui-drawer-foot",
                    "z-show": "ui.footer"
                },
                children: [{
                    name: "button",
                    attr: {
                        class: "ui-button ui-button-ghost ui-button-medium",
                        "z-bind": "ui.canceltext",
                        "z-on:click": function (this: any) {
                            this.close()
                        }
                    },
                    children: []
                }, {
                    name: "button",
                    attr: {
                        class: "ui-button ui-button-primary ui-button-medium",
                        "z-bind": "ui.oktext",
                        "z-on:click": function (this: any) {
                            this.ok()
                        }
                    },
                    children: []
                }]
            }]
        }]
    }],

    emits: ["close", "ok"],

    props: {
        title: { default: "" },
        width: { default: 320 },
        placement: { default: "right" },
        closable: { default: true },
        maskclosable: { default: true },
        footer: { default: false },
        oktext: { default: "确定" },
        canceltext: { default: "取消" }
    },

    data() {
        return {
            ui: reactive({
                title: this._props.title,
                width: this._props.width,
                placement: this._props.placement,
                closable: this._props.closable,
                maskclosable: this._props.maskclosable,
                footer: this._props.footer,
                oktext: this._props.oktext,
                canceltext: this._props.canceltext
            })
        }
    },

    methods: {

        onMaskClick(event: Event) {
            if (!this.ui.maskclosable) return

            let target = event.target as HTMLElement
            if (target && target.classList && /ui-drawer-mask/.test(target.className)) this.close()
        },

        close() {
            this.$emit("close")
        },

        ok() {
            this.$emit("ok")
        }
    },

    created() {
        syncProps(this, ["title", "width", "placement", "closable", "maskclosable", "footer", "oktext", "canceltext"])
    }
})
