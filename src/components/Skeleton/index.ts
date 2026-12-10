import { defineElement, reactive } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

/**
 * Skeleton 和 Upload 一样受"没有 z-for"的限制：行是预生成的静态节点。
 * 默认预置 5 行，用 rows 控制显示几行；每行宽度错开，看起来才像真文本。
 *
 * 注意：宽度不能写成 z-bind:style —— 它会整条覆盖 style 属性，
 * 把 z-show 写进去的 display:none 一起冲掉，所以这里用 w1~w5 的 class。
 */
let MAX_ROWS = 5

let lines: any[] = []

for (let i = 0; i < MAX_ROWS; i++) {
    lines.push({
        name: "div",
        attr: {
            class: "ui-skeleton-line ui-skeleton-w" + (i + 1),
            "z-show": "ui.rows>" + i
        },
        children: []
    })
}

export let UiSkeleton = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-skeleton'+(ui.animated?' is-animated':'')"
        },
        children: [{
            name: "div",
            attr: {
                class: "ui-skeleton-avatar",
                "z-show": "ui.avatar"
            },
            children: []
        }, {
            name: "div",
            attr: {
                class: "ui-skeleton-body"
            },
            children: [{
                name: "div",
                attr: {
                    class: "ui-skeleton-title"
                },
                children: []
            }].concat(lines)
        }]
    }],

    props: {
        rows: { default: 3 },
        avatar: { default: false },
        animated: { default: true }
    },

    data() {
        return {
            ui: reactive({
                rows: this._props.rows,
                avatar: this._props.avatar,
                animated: this._props.animated
            })
        }
    },

    created() {
        syncProps(this, ["rows", "avatar", "animated"])
    }
})
