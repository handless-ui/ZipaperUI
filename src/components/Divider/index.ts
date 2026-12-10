import { defineElement, reactive } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

export let UiDivider = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-divider ui-divider-'+ui.direction+(ui.dashed?' is-dashed':'')+(ui.text?' has-text':'')"
        },
        children: [{
            name: "span",
            attr: {
                class: "ui-divider-text",
                "z-show": "ui.text",
                "z-bind": "ui.text"
            },
            children: []
        }]
    }],

    props: {
        direction: { default: "horizontal" },
        dashed: { default: false },
        text: { default: "" }
    },

    data() {
        return {
            ui: reactive({
                direction: this._props.direction,
                dashed: this._props.dashed,
                text: this._props.text
            })
        }
    },

    created() {
        syncProps(this, ["direction", "dashed", "text"])
    }
})
