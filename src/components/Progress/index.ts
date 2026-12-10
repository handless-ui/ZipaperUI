import { defineElement, reactive, ref, watcher } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

/**
 * Progress 只有一条命脉：宽度。
 * 没有 z-style 之外的手段，所以进度值直接拼进 style 字符串，
 * 过渡动画交给 CSS 的 transition，数值变化是平滑的。
 */
export let UiProgress = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-progress ui-progress-'+ui.status+(ui.indeterminate?' is-indeterminate':'')"
        },
        children: [{
            name: "div",
            attr: {
                class: "ui-progress-track",
                "z-bind:style": "'height:'+ui.height+'px'"
            },
            children: [{
                name: "div",
                attr: {
                    class: "ui-progress-bar",
                    "z-bind:style": "'width:'+normalized+'%'"
                },
                children: []
            }]
        }, {
            name: "span",
            attr: {
                class: "ui-progress-text",
                "z-show": "ui.showtext && !ui.indeterminate",
                "z-bind": "normalized+'%'"
            },
            children: []
        }]
    }],

    props: {
        percent: { default: 0 },
        status: { default: "normal" },
        height: { default: 6 },
        showtext: { default: false },
        indeterminate: { default: false }
    },

    data() {
        return {
            ui: reactive({
                status: this._props.status,
                height: this._props.height,
                showtext: this._props.showtext,
                indeterminate: this._props.indeterminate
            }),
            // 0–100 之间截断后的整数：宽度和文字都从这里取，避免两处各算一遍
            normalized: ref(0)
        }
    },

    methods: {
        refresh() {
            let percent = Number(this._props.percent)
            if (!isFinite(percent)) percent = 0
            this.normalized = Math.max(0, Math.min(100, Math.round(percent)))
        }
    },

    created() {
        syncProps(this, ["status", "height", "showtext", "indeterminate"])
        this.refresh()

        // percent 是普通 props，得靠 watcher 才能反应到视图
        watcher(this._props, "percent", () => this.refresh())
    }
})
