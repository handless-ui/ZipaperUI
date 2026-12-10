import { defineElement, reactive } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

 /**
  * Empty 只有一个可变量：文案。插图用 CSS 画（一个圆角纸盒 + 两条折线），
  * 不引 SVG 也不引图片；插槽留给"去创建"这类按钮。
  */
export let UiEmpty = defineElement({

    template: [{
        name: "div",
        attr: {
            class: "ui-empty"
        },
        children: [{
            name: "i",
            attr: {
                class: "ui-empty-icon"
            },
            children: []
        }, {
            name: "p",
            attr: {
                class: "ui-empty-desc",
                "z-bind": "ui.description"
            },
            children: []
        }, {
            name: "div",
            attr: {
                class: "ui-empty-extra"
            },
            children: [{
                name: "slot",
                attr: {},
                children: []
            }]
        }]
    }],

    props: {
        description: { default: "暂无数据" }
    },

    data() {
        return {
            ui: reactive({
                description: this._props.description
            })
        }
    },

    created() {
        syncProps(this, ["description"])
    }
})
