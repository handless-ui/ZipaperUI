import { defineElement, reactive } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

export let UiTag = defineElement({

    template: [{
        name: "span",
        attr: {
            "z-bind:class": "'ui-tag ui-tag-'+ui.color+(ui.closable?' is-closable':'')"
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }, {
            name: "i",
            attr: {
                class: "ui-tag-close",
                "z-show": "ui.closable",
                "z-on:click": function (this: any, event: Event) {
                    this.$emit("close", event)
                }
            },
            children: ["×"]
        }]
    }],

    emits: ["close"],

    props: {
        color: { default: "default" },
        closable: { default: false }
    },

    data() {
        return {
            ui: reactive({
                color: this._props.color,
                closable: this._props.closable
            })
        }
    },

    created() {
        syncProps(this, ["color", "closable"])
    }
})
