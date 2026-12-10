import { defineElement, reactive, ref, watcher } from "zipaper"
import "./index.scss"
import { syncProps, toBool } from "../../utils/props"

/**
 * Statistic：一个标题 + 一个大号数字。
 * 数值格式化（千分位 / 小数位）在 refresh 里做一次，文字与 DOM 都读同一个 ref。
 */
export let UiStatistic = defineElement({

    template: [{
        name: "div",
        attr: {
            class: "ui-statistic"
        },
        children: [{
            name: "div",
            attr: {
                class: "ui-statistic-title",
                "z-show": "ui.title",
                "z-bind": "ui.title"
            },
            children: []
        }, {
            name: "div",
            attr: {
                class: "ui-statistic-value"
            },
            children: [{
                name: "span",
                attr: {
                    class: "ui-statistic-prefix",
                    "z-show": "ui.prefix",
                    "z-bind": "ui.prefix"
                },
                children: []
            }, {
                name: "span",
                attr: {
                    class: "ui-statistic-number",
                    "z-bind": "formatted"
                },
                children: []
            }, {
                name: "span",
                attr: {
                    class: "ui-statistic-suffix",
                    "z-show": "ui.suffix",
                    "z-bind": "ui.suffix"
                },
                children: []
            }]
        }]
    }],

    props: {
        title: { default: "" },
        value: { default: 0 },
        precision: { default: 0 },
        prefix: { default: "" },
        suffix: { default: "" },
        separator: { default: true }
    },

    data() {
        return {
            ui: reactive({
                title: this._props.title,
                prefix: this._props.prefix,
                suffix: this._props.suffix,
                separator: toBool(this._props.separator)
            }),
            formatted: ref("0")
        }
    },

    methods: {
        refresh() {
            let value = Number(this._props.value)
            let precision = Number(this._props.precision)

            if (!isFinite(value)) value = 0
            if (!isFinite(precision) || precision < 0) precision = 0

            let text = value.toFixed(Math.min(precision, 10))

            // 千分位只加在整数部分，小数部分原样保留
            if (this.ui.separator) {
                let parts = text.split(".")
                parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                text = parts.join(".")
            }

            this.formatted = text
        }
    },

    created() {
        // separator 要同时刷新格式化结果，所以自己挂 watching，不放进 syncProps
        syncProps(this, ["title", "prefix", "suffix"])
        this.refresh()

        // value / precision 不交给 syncProps，这里自己挂，改完顺手 refresh
        watcher(this._props, "value", () => this.refresh())
        watcher(this._props, "precision", () => this.refresh())
        watcher(this._props, "separator", () => {
            this.ui.separator = toBool(this._props.separator)
            this.refresh()
        })
    }
})
