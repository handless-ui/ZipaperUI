import { defineElement, reactive, watcher } from "zipaper"
import type ZipaperType from "zipaper/types/Zipaper"
import "./index.scss"
import { syncProps, toBool } from "../../utils/props"
import { getParentInstance } from "../../tool"

/**
 * 标签页容器：只持一个 current（从 0 起的下标），
 * “我是第几个”和“我这一页标题”由 ui-tab 在挂载时登记出来。
 * 导航条不是容器动态渲染的：每个 ui-tab 自带一个按钮，容器用 flex + order
 * 把这排按钮提到内容上方（.ui-tab 本身 display:contents），因此不需要 z-for。
 */
export let UiTabs = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-tabs'+(ui.stretch?' is-stretch':'')"
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }]
    }],

    emits: ["input", "change"],

    props: {
        value: { default: 0 },
        stretch: { default: false }
    },

    data() {
        return {
            // getParentInstance 靠这个 name 认出祖先标签页
            name: "ui-tabs",
            ui: reactive({
                value: 0,
                stretch: toBool(this._props.stretch)
            }),
            tabs: []
        }
    },

    methods: {

        register(tab: any) {
            this.tabs.push(tab)
            this.applyActive()
            // 子项登记发生在 setTimeout 里，可能早于 z-show 指令完成绑定；
            // 首帧补两拍（同步 + 60ms），避免选中态停在"全部隐藏"
            setTimeout(() => this.applyActive(), 0)
            setTimeout(() => this.applyActive(), 60)
        },

        unregister(tab: any) {
            let index = this.tabs.indexOf(tab)
            if (index > -1) this.tabs.splice(index, 1)
            this.applyActive()
        },

        /** 把“当前第几个”广播给所有子项，顺带把序号也发下去 */
        applyActive() {
            let value = Number(this.ui.value)
            if (!isFinite(value)) value = 0
            if (value < 0) value = 0
            if (value > this.tabs.length - 1) value = Math.max(0, this.tabs.length - 1)

            for (let i = 0; i < this.tabs.length; i++) {
                this.tabs[i].setActive(i === value, i)
            }
        },

        /** 点导航按钮：越界或重复点击忽略，合法就换页并回写 z-model */
        select(index: number) {
            if (index < 0 || index > this.tabs.length - 1) return
            if (index === Number(this.ui.value)) return

            this.ui.value = index
            this.applyActive()

            this.$emit("input", index)
            this.$emit("change", index)
        }
    },

    created() {
        syncProps(this, ["stretch"])
        this.ui.stretch = toBool(this._props.stretch)
        this.ui.value = Number(this._props.value)

        // value 要广播给子项，所以自己挂监听
        watcher(this._props, "value", () => {
            this.ui.value = Number(this._props.value)
            this.applyActive()
        })

        watcher(this._props, "stretch", () => {
            this.ui.stretch = toBool(this._props.stretch)
        })
    }
})

export let UiTab = defineElement({

    template: [{
        name: "div",
        attr: {
            class: "ui-tab"
        },
        children: [{
            name: "button",
            attr: {
                "z-bind:class": "'ui-tabs-navitem'+(ui.active?' is-active':'')+(ui.disabled?' is-disabled':'')",
                type: "button",
                "z-bind": "ui.title",
                "z-on:click": function (this: any, event: Event) { this.select(event) }
            },
            children: []
        }, {
            name: "div",
            attr: {
                class: "ui-tab-body",
                "z-show": "ui.active"
            },
            children: [{
                name: "slot",
                attr: {},
                children: []
            }]
        }]
    }],

    props: {
        title: { default: "" },
        disabled: { default: false }
    },

    data() {
        return {
            ui: reactive({
                title: this._props.title,
                disabled: toBool(this._props.disabled),
                active: false
            }),
            index: 0,
            tabsInstance: null
        }
    },

    methods: {

        /** 由祖先标签页调用：告诉自己是第几项、是不是当前页 */
        setActive(active: boolean, index?: number) {
            if (typeof index === "number") this.index = index
            this.ui.active = active
        },

        select(event: Event) {
            if (this.ui.disabled) return

            // 按钮点击不往外冒，避免宿主上的 click 再收一次
            event.stopPropagation()

            if (this.tabsInstance) this.tabsInstance.select(this.index)
        }
    },

    created() {
        syncProps(this, ["title", "disabled"])

        watcher(this._props, "disabled", () => {
            this.ui.disabled = toBool(this._props.disabled)
        })

        getParentInstance.call(this, "ui-tabs", (instance: ZipaperType) => {
            this.tabsInstance = instance
            instance.register(this)
        })
    },

    beforeDestroy() {
        this.tabsInstance?.unregister(this)
    }
})
