import { defineElement, reactive, watcher } from "zipaper"
import type ZipaperType from "zipaper/types/Zipaper"
import "./index.scss"
import { syncProps, toBool } from "../../utils/props"
import { getParentInstance } from "../../tool"

/**
 * 时间线：容器只负责“谁最后一项、总共几项”，
 * 圆点、竖线、内容全部由 ui-timeline-item 自己画。
 */
export let UiTimeline = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-timeline'+(ui.compact?' is-compact':'')"
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }]
    }],

    props: {
        compact: { default: false }
    },

    data() {
        return {
            // getParentInstance 靠这个 name 认出祖先时间线
            name: "ui-timeline",
            ui: reactive({
                compact: toBool(this._props.compact)
            }),
            items: []
        }
    },

    methods: {

        register(item: any) {
            this.items.push(item)
            this.updateState()
        },

        unregister(item: any) {
            let index = this.items.indexOf(item)
            if (index > -1) this.items.splice(index, 1)
            this.updateState()
        },

        /** 把“我是不是最后一项”发给每个条目，最后一项不画竖线 */
        updateState() {
            for (let i = 0; i < this.items.length; i++) {
                this.items[i].applyState(i, this.items.length)
            }
        }
    },

    created() {
        syncProps(this, ["compact"])
        watcher(this._props, "compact", () => {
            this.ui.compact = toBool(this._props.compact)
        })
    }
})

export let UiTimelineItem = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-timeline-item'+(ui.last?' is-last':'')"
        },
        children: [{
            name: "div",
            attr: {
                class: "ui-timeline-axis"
            },
            children: [{
                name: "span",
                attr: {
                    "z-bind:class": "'ui-timeline-dot is-'+ui.color"
                },
                children: []
            }]
        }, {
            name: "div",
            attr: {
                class: "ui-timeline-content"
            },
            children: [{
                name: "div",
                attr: {
                    class: "ui-timeline-title",
                    "z-show": "ui.title",
                    "z-bind": "ui.title"
                },
                children: []
            }, {
                name: "div",
                attr: {
                    class: "ui-timeline-body"
                },
                children: [{
                    name: "slot",
                    attr: {},
                    children: []
                }]
            }, {
                name: "div",
                attr: {
                    class: "ui-timeline-time",
                    "z-show": "ui.time",
                    "z-bind": "ui.time"
                },
                children: []
            }]
        }]
    }],

    props: {
        title: { default: "" },
        time: { default: "" },
        color: { default: "blue" }
    },

    data() {
        return {
            ui: reactive({
                title: this._props.title,
                time: this._props.time,
                color: this._props.color || "blue",
                last: false
            }),
            timelineInstance: null
        }
    },

    methods: {

        /** 由祖先时间线调用：告诉自己是第几项、一共几项 */
        applyState(index: number, total: number) {
            this.ui.last = index === total - 1
        }
    },

    created() {
        syncProps(this, ["title", "time", "color"])

        watcher(this._props, "color", () => {
            this.ui.color = this._props.color || "blue"
        })

        getParentInstance.call(this, "ui-timeline", (instance: ZipaperType) => {
            this.timelineInstance = instance
            instance.register(this)
        })
    },

    beforeDestroy() {
        this.timelineInstance?.unregister(this)
    }
})
