import { defineElement, reactive, ref, watcher } from "zipaper"
import "./index.scss"
import { syncProps, toBool } from "../../utils/props"

/** 最多同时显示 5 个页码，总数超过 7 时收窄到当前页附近，两端用 … 表示还有更多 */
function buildSlots(current: number, total: number) {
    let start = current - 2
    let end = current + 2

    if (total <= 7) {
        start = 1
        end = total
    } else {
        if (start < 2) {
            start = 1
            end = 5
        }
        if (end > total - 1) {
            end = total
            start = total - 4
        }
    }

    let slots: any[] = []
    for (let i = start; i <= end; i++) {
        slots.push({ label: String(i), page: i, show: true, on: i === current })
    }
    while (slots.length < 5) slots.push({ label: "", page: 0, show: false, on: false })

    return slots
}

export let UiPagination = defineElement({

    template: [{
        name: "div",
        attr: {
            class: "ui-pagination"
        },
        children: [{
            name: "div",
            attr: {
                class: "ui-pagination-total",
                "z-show": "ui.showtotal",
                "z-bind": "totalText"
            },
            children: []
        }, {
            name: "button",
            attr: {
                "z-bind:class": "'ui-pagination-btn'+(canPrev?'':' is-disabled')",
                "z-on:click": function (this: any) { this.goPage(this.ui.page - 1) }
            },
            children: ["‹"]
        }, {
            name: "a",
            attr: {
                "z-bind:class": "'ui-pagination-item'+(ui.s1.on?' is-on':'')",
                "z-show": "ui.s1.show",
                "z-bind": "ui.s1.label",
                "z-on:click": function (this: any) { this.goPage(this.ui.s1.page) }
            },
            children: []
        }, {
            name: "span",
            attr: {
                class: "ui-pagination-ellipsis",
                "z-show": "ui.ellipsishead"
            },
            children: ["…"]
        }, {
            name: "a",
            attr: {
                "z-bind:class": "'ui-pagination-item'+(ui.s2.on?' is-on':'')",
                "z-show": "ui.s2.show",
                "z-bind": "ui.s2.label",
                "z-on:click": function (this: any) { this.goPage(this.ui.s2.page) }
            },
            children: []
        }, {
            name: "a",
            attr: {
                "z-bind:class": "'ui-pagination-item'+(ui.s3.on?' is-on':'')",
                "z-show": "ui.s3.show",
                "z-bind": "ui.s3.label",
                "z-on:click": function (this: any) { this.goPage(this.ui.s3.page) }
            },
            children: []
        }, {
            name: "a",
            attr: {
                "z-bind:class": "'ui-pagination-item'+(ui.s4.on?' is-on':'')",
                "z-show": "ui.s4.show",
                "z-bind": "ui.s4.label",
                "z-on:click": function (this: any) { this.goPage(this.ui.s4.page) }
            },
            children: []
        }, {
            name: "a",
            attr: {
                "z-bind:class": "'ui-pagination-item'+(ui.s5.on?' is-on':'')",
                "z-show": "ui.s5.show",
                "z-bind": "ui.s5.label",
                "z-on:click": function (this: any) { this.goPage(this.ui.s5.page) }
            },
            children: []
        }, {
            name: "span",
            attr: {
                class: "ui-pagination-ellipsis",
                "z-show": "ui.ellipsis"
            },
            children: ["…"]
        }, {
            name: "button",
            attr: {
                "z-bind:class": "'ui-pagination-btn'+(canNext?'':' is-disabled')",
                "z-on:click": function (this: any) { this.goPage(this.ui.page + 1) }
            },
            children: ["›"]
        }]
    }],

    emits: ["input", "change"],

    props: {
        total: { default: 0 },
        pagesize: { default: 10 },
        value: { default: 1 },
        showtotal: { default: false }
    },

    data() {
        return {
            ui: reactive({
                page: 1,
                totalPages: 1,
                showtotal: toBool(this._props.showtotal),
                s1: { label: "1", page: 1, show: true, on: true },
                s2: { label: "", page: 0, show: false, on: false },
                s3: { label: "", page: 0, show: false, on: false },
                s4: { label: "", page: 0, show: false, on: false },
                s5: { label: "", page: 0, show: false, on: false },
                ellipsishead: false,
                ellipsis: false
            }),
            totalText: ref(""),
            canPrev: ref(false),
            canNext: ref(false)
        }
    },

    methods: {

        /** 按 total / pagesize 算出总页数，再把给定页码摆进 5 个槽位 */
        apply(page: number) {
            let total = Number(this._props.total)
            let pagesize = Number(this._props.pagesize)

            if (!isFinite(total) || total < 0) total = 0
            if (!isFinite(pagesize) || pagesize <= 0) pagesize = 10

            let totalPages = Math.max(1, Math.ceil(total / pagesize))

            if (!isFinite(page) || page < 1) page = 1
            if (page > totalPages) page = totalPages

            this.ui.page = page
            this.ui.totalPages = totalPages

            let slots = buildSlots(page, totalPages)
            this.ui.s1 = slots[0]
            this.ui.s2 = slots[1]
            this.ui.s3 = slots[2]
            this.ui.s4 = slots[3]
            this.ui.s5 = slots[4]

            this.ui.ellipsishead = Number(slots[0].label) > 1
            this.ui.ellipsis = Number(slots[4].label) < totalPages

            this.canPrev = page > 1
            this.canNext = page < totalPages
            this.totalText = "共 " + total + " 条 / " + totalPages + " 页"
        },

        /** 从 props.value 重新同步（外部改了 value 时用） */
        refresh() {
            this.apply(Number(this._props.value))
            if (!this.ui.showtotal) this.ui.showtotal = toBool(this._props.showtotal)
        },

        /** 翻页：越界忽略，合法就推进本地页码并发事件回写 z-model */
        goPage(page: number) {
            if (page < 1 || page > this.ui.totalPages || page === this.ui.page) return

            this.apply(page)

            this.$emit("input", page)
            this.$emit("change", page)
        }
    },

    created() {
        syncProps(this, ["total", "pagesize"])
        this.ui.showtotal = toBool(this._props.showtotal)

        watcher(this._props, "value", () => {
            let next = Number(this._props.value)
            if (isFinite(next) && next !== this.ui.page) this.apply(next)
        })

        watcher(this._props, "showtotal", () => {
            this.ui.showtotal = toBool(this._props.showtotal)
        })

        this.apply(Number(this._props.value))
    }
})
