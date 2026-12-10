import { defineElement, reactive } from "zipaper"
import type ZipaperType from "zipaper/types/Zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"
import { getParentInstance } from "../../tool"

/**
 * 面包屑：容器只负责分隔符，具体路径由 ui-breadcrumb-item 拼出来。
 * 分隔符走 CSS 变量（--ui-breadcrumb-sep），item 用 ::after 读取，改一次全生效。
 *
 * 注意：每个 item 外面都套了一层真实 slot，:last-child 对每个 item 都成立，
 * 所以「最后一项不画分隔符」不能交给 CSS 伪类，改由容器登记后广播 is-last。
 */
export let UiBreadcrumb = defineElement({

    template: [{
        name: "div",
        attr: {
            class: "ui-breadcrumb",
            // 分隔符必须是带引号的字符串，否则 content 解析不合法会画不出东西
            "z-bind:style": "'--ui-breadcrumb-sep:\"'+ui.separator+'\"'"
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }]
    }],

    props: {
        separator: { default: "/" }
    },

    data() {
        return {
            // getParentInstance 靠这个 name 认出祖先面包屑
            name: "ui-breadcrumb",
            ui: reactive({
                separator: this._props.separator
            }),
            childs: []
        }
    },

    methods: {

        register(item: any) {
            this.childs.push(item)
            this.refreshLast()
        },

        unregister(item: any) {
            let index = this.childs.indexOf(item)
            if (index > -1) this.childs.splice(index, 1)
            this.refreshLast()
        },

        /** 只有最后一项不画分隔符 / 不留右边距 */
        refreshLast() {
            for (let i = 0; i < this.childs.length; i++) {
                this.childs[i].applyLast(i === this.childs.length - 1)
            }
        }
    },

    created() {
        syncProps(this, ["separator"])
    }
})

export let UiBreadcrumbItem = defineElement({

    template: [{
        name: "a",
        attr: {
            // 没有 href 时不加 is-link，且 CSS 关掉指针事件，点它不会有反应
            "z-bind:class": "'ui-breadcrumb-item'+(ui.href?' is-link':' is-plain')+(ui.last?' is-last':'')",
            "z-bind:href": "ui.href"
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }]
    }],

    props: {
        href: { default: "" }
    },

    data() {
        return {
            ui: reactive({
                href: this._props.href,
                last: false
            }),
            bcInstance: null as ZipaperType | null
        }
    },

    methods: {

        /** 由祖先面包屑调用：告诉自己是最后一项 */
        applyLast(last: boolean) {
            this.ui.last = !!last
        }
    },

    created() {
        syncProps(this, ["href"])

        getParentInstance.call(this, "ui-breadcrumb", (instance: ZipaperType) => {
            this.bcInstance = instance
            instance.register(this)
        })
    },

    beforeDestroy() {
        this.bcInstance?.unregister(this)
    }
})
