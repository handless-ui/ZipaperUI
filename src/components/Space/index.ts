import { defineElement, reactive } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

export let UiSpace = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-space ui-space-'+ui.direction+(ui.wrap?' is-wrap':'')",
            "z-bind:style": "'gap:'+ui.size+'px'"
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }]
    }],

    props: {
        size: { default: 8 },
        direction: { default: "row" },
        wrap: { default: true }
    },

    data() {
        return {
            ui: reactive({
                size: this._props.size,
                direction: this._props.direction,
                wrap: this._props.wrap
            })
        }
    },

    created() {
        syncProps(this, ["size", "direction", "wrap"])
    }
})
