import { defineElement, ref, reactive, watcher } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

export let UiBadge = defineElement({

    template: [{
        name: "span",
        attr: {
            class: "ui-badge",
            "z-bind:style": "ui.color?'--ui-badge-color:'+ui.color:''"
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }, {
            name: "sup",
            attr: {
                class: "ui-badge-dot",
                "z-show": "showDot"
            },
            children: []
        }, {
            name: "sup",
            attr: {
                class: "ui-badge-count",
                "z-show": "showCount",
                "z-bind": "countText"
            },
            children: []
        }]
    }],

    props: {
        value: { default: 0 },
        max: { default: 99 },
        dot: { default: false },
        showzero: { default: false },
        color: { default: "" }
    },

    data() {
        return {
            ui: reactive({
                color: this._props.color
            }),
            showDot: ref(false),
            showCount: ref(false),
            countText: ref("")
        }
    },

    methods: {
        refresh() {
            let value = Number(this._props.value)

            // 空值 / 非数字一律按 0 处理，别在角标上显示 NaN
            if (isNaN(value) || value < 0) value = 0

            let max = Number(this._props.max)
            if (isNaN(max) || max < 0) max = 99

            this.showDot = !!this._props.dot
            this.showCount = !this.showDot && (value > 0 || this._props.showzero)
            this.countText = value > max ? max + "+" : String(value)
        }
    },

    created() {
        syncProps(this, ["color"])
        this.refresh()

        watcher(this._props, "value", () => this.refresh())
        watcher(this._props, "max", () => this.refresh())
        watcher(this._props, "dot", () => this.refresh())
        watcher(this._props, "showzero", () => this.refresh())
    }
})
