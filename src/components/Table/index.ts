import { defineElement, reactive, ref, watcher } from "zipaper"
import type ZipaperType from "zipaper/types/Zipaper"
import "./index.scss"
import { syncProps, toBool } from "../../utils/props"
import { getParentInstance } from "../../tool"

/**
 * 表格：没有 z-for，所以不接管数据渲染，只做“结构 + 主题”。
 * 行 / 表头 / 单元格都是子标签，宿主统一 display:contents 摊平，
 * 内层 div 用 display:table-row / table-cell 拼成一张真正的 CSS 表格，
 * 列宽按内容自动对齐，不用手写列定义。
 */
export let UiTable = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-table'+(ui.border?' is-border':'')+(ui.compact?' is-compact':'')"
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }]
    }],

    props: {
        stripe: { default: false },
        border: { default: false },
        compact: { default: false }
    },

    data() {
        return {
            // getParentInstance 靠这个 name 认出祖先表格
            name: "ui-table",
            ui: reactive({
                stripe: toBool(this._props.stripe),
                border: toBool(this._props.border),
                compact: toBool(this._props.compact)
            }),
            rows: []
        }
    },

    methods: {

        registerRow(row: any) {
            this.rows.push(row)
            this.refreshRows()
        },

        unregisterRow(row: any) {
            let index = this.rows.indexOf(row)
            if (index > -1) this.rows.splice(index, 1)
            this.refreshRows()
        },

        /** 斑马纹：把“我是第几行、要不要隔行底色”发给每一行 */
        refreshRows() {
            for (let i = 0; i < this.rows.length; i++) {
                this.rows[i].applyState(i, this.ui.stripe)
            }
        }
    },

    created() {
        syncProps(this, ["stripe", "border", "compact"])

        watcher(this._props, "stripe", () => {
            this.ui.stripe = toBool(this._props.stripe)
            this.refreshRows()
        })

        watcher(this._props, "border", () => {
            this.ui.border = toBool(this._props.border)
        })

        watcher(this._props, "compact", () => {
            this.ui.compact = toBool(this._props.compact)
        })
    }
})

export let UiTableHead = defineElement({

    template: [{
        name: "div",
        attr: {
            class: "ui-table-head"
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }]
    }]
})

export let UiTableRow = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-table-row'+(ui.even?' is-even':'')"
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }]
    }],

    data() {
        return {
            ui: reactive({
                even: false
            }),
            tableInstance: null
        }
    },

    methods: {

        /** 由祖先表格调用：告诉自己是第几行、当前是否开斑马纹 */
        applyState(index: number, stripe: boolean) {
            this.ui.even = !!stripe && index % 2 === 1
        }
    },

    created() {
        getParentInstance.call(this, "ui-table", (instance: ZipaperType) => {
            this.tableInstance = instance
            instance.registerRow(this)
        })
    },

    beforeDestroy() {
        this.tableInstance?.unregisterRow(this)
    }
})

export let UiTableTh = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-table-th'+(ui.align?' is-'+ui.align:'')+(ui.sortable?' is-sortable':'')+(order?' is-sort-'+order:'')",
            role: "columnheader",
            "z-on:click": function (this: any) {
                this.toggleSort()
            }
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }, {
            // 排序指示：上下两个小三角，当前方向高亮
            name: "span",
            attr: {
                class: "ui-table-sort",
                "z-show": "ui.sortable"
            },
            children: [{
                name: "i",
                attr: {
                    class: "ui-table-sort-up"
                },
                children: []
            }, {
                name: "i",
                attr: {
                    class: "ui-table-sort-down"
                },
                children: []
            }]
        }]
    }],

    emits: ["sort"],

    props: {
        align: { default: "" },
        sortable: { default: false }
    },

    data() {
        return {
            ui: reactive({
                align: this._props.align,
                sortable: toBool(this._props.sortable)
            }),
            // "" 未排序 → asc → desc → ""
            order: ref(""),
            label: ref("")
        }
    },

    methods: {

        toggleSort() {
            if (!this.ui.sortable) return

            let order = ""
            if (this.order === "") order = "asc"
            else if (this.order === "asc") order = "desc"

            this.order = order
            this.$emit("sort", {
                order: order,
                title: (this.__el.textContent || "").trim()
            })
        }
    },

    created() {
        syncProps(this, ["align"])
        watcher(this._props, "sortable", () => {
            this.ui.sortable = toBool(this._props.sortable)
            if (!this.ui.sortable) this.order = ""
        })
    }
})

export let UiTableTd = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-table-td'+(ui.align?' is-'+ui.align:'')",
            role: "cell"
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }]
    }],

    props: {
        align: { default: "" }
    },

    data() {
        return {
            ui: reactive({
                align: this._props.align
            })
        }
    },

    created() {
        syncProps(this, ["align"])
    }
})
