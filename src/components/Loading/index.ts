import "./index.scss"
import { defineElement, reactive } from "zipaper"
import { syncProps } from "../../utils/props"

/**
 * Loading 就两种形态：整块占位的 spinner、以及遮住一整块区域的 loading 遮罩。
 * 都用纯 CSS 画，不引图片也不引字体，颜色跟 currentColor / 主色走。
 */
export let UiLoading = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-loading ui-loading-'+ui.size+(ui.mask?' is-mask':'')"
        },
        children: [{
            name: "i",
            attr: {
                class: "ui-loading-spinner"
            },
            children: []
        }, {
            name: "span",
            attr: {
                class: "ui-loading-text",
                "z-show": "ui.text",
                "z-bind": "ui.text"
            },
            children: []
        }]
    }],

    props: {
        text: { default: "" },
        size: { default: "medium" },
        mask: { default: false }
    },

    data() {
        return {
            ui: reactive({
                text: this._props.text,
                size: this._props.size,
                mask: this._props.mask
            })
        }
    },

    created() {
        syncProps(this, ["text", "size", "mask"])
    }
})
