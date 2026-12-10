import { defineElement, reactive } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

export let UiIcon = defineElement({

    template: [{
        name: "i",
        attr: {
            "z-bind:class": "'ui-icon ui-icon-'+ui.name",
            "z-bind:style": "'width:'+ui.size+'px;height:'+ui.size+'px'+(ui.color?';color:'+ui.color:'')"
        },
        children: []
    }],

    props: {
        name: { default: "" },
        size: { default: 16 },
        color: { default: "" }
    },

    data() {
        return {
            ui: reactive({
                name: this._props.name,
                size: this._props.size,
                color: this._props.color
            })
        }
    },

    created() {
        syncProps(this, ["name", "size", "color"])
    }
})
