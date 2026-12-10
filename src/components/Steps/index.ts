import { defineElement, reactive, ref, watcher } from "zipaper"
import type ZipaperType from "zipaper/types/Zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"
import { getParentInstance } from "../../tool"

/**
 * 步骤条：容器只持 current，知道自己第几项由子项登记时决定。
 * 子项状态优先用自己传的 status，没传就按"小于 current 是已完成、等于 current 是进行中"推。
 */
export let UiSteps = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-steps ui-steps-'+ui.direction"
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }]
    }],

    props: {
        current: { default: 0 },
        direction: { default: "horizontal" }
    },

    data() {
        return {
            // getParentInstance 靠这个 name 认出祖先步骤条
            name: "ui-steps",
            ui: reactive({
                current: this._props.current,
                direction: this._props.direction
            }),
            childs: []
        }
    },

    methods: {

        /** Step 挂载后登记自己，登记完立刻按当前序号刷一次状态 */
        register(step: any) {
            this.childs.push(step)
            this.updateState()
        },

        unregister(step: any) {
            let index = this.childs.indexOf(step)
            if (index > -1) this.childs.splice(index, 1)
            this.updateState()
        },

        updateState() {
            let current = Number(this.ui.current)
            if (!isFinite(current)) current = 0

            for (let i = 0; i < this.childs.length; i++) {
                this.childs[i].applyState(i, current)
            }
        }
    },

    created() {
        syncProps(this, ["direction"])

        // current 要广播给子项，所以自己挂监听，不放进 syncProps
        watcher(this._props, "current", () => {
            this.ui.current = Number(this._props.current)
            this.updateState()
        })

        this.ui.current = Number(this._props.current)
    }
})

export let UiStep = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-step is-'+ui.state"
        },
        children: [{
            name: "div",
            attr: {
                class: "ui-step-head"
            },
            children: [{
                name: "div",
                attr: {
                    class: "ui-step-icon"
                },
                children: [{
                    name: "span",
                    attr: {
                        "z-bind": "iconText"
                    },
                    children: []
                }]
            }, {
                name: "div",
                attr: {
                    class: "ui-step-title",
                    "z-bind": "ui.title"
                },
                children: []
            }, {
                // 横向连接线：跟在标题后面吃满剩余宽度，不会压到文字
                name: "span",
                attr: {
                    class: "ui-step-line-inline",
                    "z-show": "showLine"
                },
                children: []
            }]
        }, {
            name: "div",
            attr: {
                class: "ui-step-desc",
                "z-show": "ui.description",
                "z-bind": "ui.description"
            },
            children: []
        }, {
            name: "div",
            attr: {
                class: "ui-step-line",
                "z-show": "showLine"
            },
            children: []
        }]
    }],

    props: {
        title: { default: "" },
        description: { default: "" },
        status: { default: "" }
    },

    data() {
        return {
            ui: reactive({
                title: this._props.title,
                description: this._props.description,
                status: this._props.status,
                state: "wait"
            }),
            iconText: ref("1"),
            // 最后一项不画连接线
            showLine: ref(true),
            stepsInstance: null,
            index: 0
        }
    },

    methods: {

        /** 由祖先步骤条调用：告诉自己是第几项、当前走到哪 */
        applyState(index: number, current: number) {
            this.index = index

            let state = this.ui.status

            if (!state) {
                if (index < current) state = "finish"
                else if (index === current) state = "process"
                else state = "wait"
            }

            this.ui.state = state
            this.iconText = state === "finish" ? "✓" : (state === "error" ? "!" : String(index + 1))
            this.showLine = this.stepsInstance ? index < this.stepsInstance.childs.length - 1 : false
        }
    },

    created() {
        syncProps(this, ["title", "description"])

        // status 要同时刷新 state 与图标，所以自己挂
        watcher(this._props, "status", () => {
            this.ui.status = this._props.status
            if (this.stepsInstance) this.stepsInstance.updateState()
        })

        getParentInstance.call(this, "ui-steps", (instance: ZipaperType) => {
            this.stepsInstance = instance
            instance.register(this)
        })
    },

    beforeDestroy() {
        this.stepsInstance?.unregister(this)
    }
})
