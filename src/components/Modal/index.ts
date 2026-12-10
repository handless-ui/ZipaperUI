import { defineElement, reactive } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

/**
 * Modal 用 z-show 控制显隐：<ui-modal z-show="open">。
 *
 * 不加传送门——遮罩是 position:fixed，DOM 挂在哪都不影响定位，
 * 反而省掉"宿主被移除时把节点从 body 里摘掉"的一整套清理。
 * 代价是祖先元素如果有 transform / filter 会改变 fixed 的参照系，这点写进文档。
 */
export let UiModal = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-modal-mask'+(ui.maskclosable?' is-maskclosable':'')",
            "z-on:click": function (this: any, event: Event) {
                this.onMaskClick(event)
            }
        },
        children: [{
            name: "div",
            attr: {
                class: "ui-modal",
                "z-bind:style": "'width:'+ui.width+'px'",
                "z-on:click": function (event: Event) {
                    // 面板内部点击不能冒泡到遮罩，否则点内容就关窗
                    event.stopPropagation()
                }
            },
            children: [{
                name: "div",
                attr: {
                    class: "ui-modal-head"
                },
                children: [{
                    name: "span",
                    attr: {
                        class: "ui-modal-title",
                        "z-bind": "ui.title"
                    },
                    children: []
                }, {
                    name: "i",
                    attr: {
                        class: "ui-modal-close",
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
                    class: "ui-modal-body"
                },
                children: [{
                    name: "slot",
                    attr: {},
                    children: []
                }]
            }, {
                name: "div",
                attr: {
                    class: "ui-modal-foot",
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
        width: { default: 420 },
        closable: { default: true },
        maskclosable: { default: true },
        footer: { default: true },
        oktext: { default: "确定" },
        canceltext: { default: "取消" }
    },

    data() {
        return {
            ui: reactive({
                title: this._props.title,
                width: this._props.width,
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

            // 只有点在遮罩本身（而不是面板）上才算点外部
            let target = event.target as HTMLElement
            if (target && target.classList && target.classList.contains("ui-modal-mask")) this.close()
        },

        close() {
            this.$emit("close")
        },

        ok() {
            this.$emit("ok")
        }
    },

    created() {
        syncProps(this, ["title", "width", "closable", "maskclosable", "footer", "oktext", "canceltext"])
    }
})
