import { defineElement, reactive, ref, watcher } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

/**
 * Avatar：有图用图，没图用文字（取首字），尺寸与形状走 class。
 * 图片加载失败时浏览器会显示破图，这里不监听 error，交给业务传能用的地址。
 */
export let UiAvatar = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-avatar ui-avatar-'+ui.size+(ui.shape==='square'?' is-square':'')"
        },
        children: [{
            name: "img",
            attr: {
                class: "ui-avatar-img",
                "z-show": "ui.src ? true : false",
                "z-bind:src": "ui.src",
                "z-bind:alt": "ui.text"
            },
            children: []
        }, {
            name: "span",
            attr: {
                class: "ui-avatar-text",
                "z-show": "ui.src ? false : true",
                "z-bind": "initial"
            },
            children: []
        }]
    }],

    props: {
        src: { default: "" },
        text: { default: "" },
        size: { default: "medium" },
        shape: { default: "circle" }
    },

    data() {
        return {
            ui: reactive({
                src: this._props.src,
                text: this._props.text,
                size: this._props.size,
                shape: this._props.shape
            }),
            initial: ref(getInitial(this._props.text))
        }
    },

    created() {
        // text 不交给 syncProps：它要同时驱动 ui.text 和首字，watcher 一个 key 只能挂一个
        syncProps(this, ["src", "size", "shape"])

        watcher(this._props, "text", () => {
            this.ui.text = this._props.text
            this.initial = getInitial(this._props.text)
        })
    }
})

/** 取首字：中英文都按"第一个字符"处理，emoji 之类不特殊处理 */
function getInitial(text: string) {
    let value = (text == null ? "" : String(text)).trim()
    return value ? value.slice(0, 1).toUpperCase() : ""
}
