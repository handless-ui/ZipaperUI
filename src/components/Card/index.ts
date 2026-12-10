import { defineElement, reactive } from "zipaper"
import "./index.scss"
import { syncProps, toBool } from "../../utils/props"

/**
 * Card 是最简单的容器：一个头（标题 + 副标题）+ 一块正文插槽。
 * 没有 footer 插槽可用（框架只支持默认插槽），要底部操作区就写在正文末尾。
 */
export let UiCard = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-card'+(ui.hoverable?' is-hoverable':'')+(ui.bordered?' is-bordered':'')"
        },
        children: [{
            name: "div",
            attr: {
                class: "ui-card-head",
                // 表达式不支持 ||，只能嵌套三元；没有标题也没副标题/右侧内容就不显示头
                "z-show": "ui.title ? true : (ui.subtitle ? true : (ui.extra ? true : false))"
            },
            children: [{
                name: "div",
                attr: {
                    class: "ui-card-title"
                },
                children: [{
                    name: "span",
                    attr: {
                        "z-bind": "ui.title"
                    },
                    children: []
                }, {
                    name: "span",
                    attr: {
                        class: "ui-card-subtitle",
                        "z-show": "ui.subtitle",
                        "z-bind": "ui.subtitle"
                    },
                    children: []
                }]
            }, {
                name: "div",
                attr: {
                    class: "ui-card-extra",
                    "z-show": "ui.extra",
                    "z-bind": "ui.extra"
                },
                children: []
            }]
        }, {
            name: "div",
            attr: {
                class: "ui-card-body"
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
        subtitle: { default: "" },
        extra: { default: "" },
        hoverable: { default: false },
        bordered: { default: true }
    },

    data() {
        return {
            ui: reactive({
                title: this._props.title,
                subtitle: this._props.subtitle,
                extra: this._props.extra,
                hoverable: toBool(this._props.hoverable),
                bordered: toBool(this._props.bordered)
            }),
            // 初始状态同步算一次，后续由 z-show 的表达式自己跟随 ui
            hasHead: !!(this._props.title || this._props.subtitle || this._props.extra)
        }
    },

    created() {
        syncProps(this, ["title", "subtitle", "extra", "hoverable", "bordered"])
        this.ui.hoverable = toBool(this._props.hoverable)
        this.ui.bordered = toBool(this._props.bordered)
    }
})
