import { defineElement, reactive } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

export let UiButton = defineElement({

    template: [{
        name: "button",
        attr: {
            "z-bind:class": "'ui-button ui-button-'+ui.type+' ui-button-'+ui.size+(ui.block?' is-block':'')+(ui.loading?' is-loading':'')+(ui.disabled?' is-disabled':'')",
            "z-bind:type": "ui.nativetype",
            "z-bind:aria-disabled": "ui.disabled?'true':'false'",
            "z-bind:aria-busy": "ui.loading?'true':'false'",
            "z-on:click": function (this: any, event: Event) {
                if (this.ui.disabled || this.ui.loading) {
                    // 禁用 / 加载中：吞掉事件，别让它冒泡到宿主
                    event.preventDefault()
                    event.stopPropagation()
                }
            }
        },
        children: [{
            name: "span",
            attr: {
                class: "ui-button-loading",
                "z-show": "ui.loading"
            },
            children: []
        }, {
            name: "slot",
            attr: {},
            children: []
        }]
    }],

    props: {
        type: { default: "default" },
        size: { default: "medium" },
        nativetype: { default: "button" },
        disabled: { default: false },
        loading: { default: false },
        block: { default: false }
    },

    data() {
        return {
            ui: reactive({
                type: this._props.type,
                size: this._props.size,
                nativetype: this._props.nativetype,
                disabled: this._props.disabled,
                loading: this._props.loading,
                block: this._props.block
            })
        }
    },

    created() {
        syncProps(this, ["type", "size", "nativetype", "disabled", "loading", "block"])
    }
})
