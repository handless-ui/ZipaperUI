import { defineElement, ref, reactive, watcher } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

/**
 * Tooltip 是 P2 里唯一要算坐标的组件。
 *
 * 做法：气泡不在宿主内部渲染，而是在 created 里建一个 div 挂到 body（传送门已验证可用），
 * 显示时用 getBoundingClientRect 算位置，带 8px 间距、视口内翻转、滚动与 resize 跟随。
 * 这样不会被子容器的 overflow:hidden 裁掉，也不用改宿主的 position。
 *
 * 为什么不用 z-show 控气泡：气泡是命令式创建的节点，没有对应实例，
 * 直接改 style 更直接，也省掉一个常驻空壳。
 */

/** 气泡与触发器之间的间距 */
const GAP = 8

/** 贴边翻转时的安全距离 */
const EDGE = 4

export let UiTooltip = defineElement({

    template: [{
        name: "span",
        attr: {
            class: "ui-tooltip",
            "z-on:mouseenter": function (this: any) {
                if (this.ui.trigger === "hover") this.showTip()
            },
            "z-on:mouseleave": function (this: any) {
                if (this.ui.trigger === "hover") this.hideTip()
            },
            "z-on:focusin": function (this: any) {
                if (this.ui.trigger === "hover") this.showTip()
            },
            "z-on:focusout": function (this: any) {
                if (this.ui.trigger === "hover") this.hideTip()
            },
            "z-on:click": function (this: any) {
                if (this.ui.trigger === "click") this.toggle()
            }
        },
        children: [{
            name: "slot",
            attr: {},
            children: []
        }]
    }],

    emits: ["show", "hide"],

    props: {
        content: { default: "" },
        placement: { default: "top" },
        trigger: { default: "hover" },
        disabled: { default: false }
    },

    data() {
        return {
            ui: reactive({
                content: this._props.content,
                placement: this._props.placement,
                trigger: this._props.trigger,
                disabled: this._props.disabled
            }),
            visible: ref(false)
        }
    },

    methods: {

        showTip() {
            if (this.ui.disabled || !this.ui.content) return

            this.visible = true
            this.reposition()
            this.$emit("show")
        },

        hideTip() {
            if (!this.visible) return

            this.visible = false
            if (this.__bubble) this.__bubble.style.display = "none"
            this.$emit("hide")
        },

        toggle() {
            if (this.visible) this.hideTip()
            else this.showTip()
        },

        /** 算位置：先按 placement 摆，超出视口就翻到对面 */
        reposition() {
            let bubble = this.__bubble
            if (!bubble) return

            bubble.textContent = this.ui.content
            bubble.className = "ui-tooltip-bubble ui-tooltip-" + this.ui.placement
            bubble.style.display = "block"

            let host = this.__el.getBoundingClientRect()
            let tip = bubble.getBoundingClientRect()

            let placement = resolvePlacement(this.ui.placement, host, tip)
            if (placement !== this.ui.placement) bubble.className = "ui-tooltip-bubble ui-tooltip-" + placement

            let left = 0
            let top = 0

            if (placement === "top") {
                left = host.left + host.width / 2 - tip.width / 2
                top = host.top - tip.height - GAP
            } else if (placement === "bottom") {
                left = host.left + host.width / 2 - tip.width / 2
                top = host.bottom + GAP
            } else if (placement === "left") {
                left = host.left - tip.width - GAP
                top = host.top + host.height / 2 - tip.height / 2
            } else {
                left = host.right + GAP
                top = host.top + host.height / 2 - tip.height / 2
            }

            // 横向与纵向都别出屏
            left = Math.max(EDGE, Math.min(left, viewportWidth() - tip.width - EDGE))
            top = Math.max(EDGE, Math.min(top, viewportHeight() - tip.height - EDGE))

            bubble.style.left = Math.round(left) + "px"
            bubble.style.top = Math.round(top) + "px"
        }
    },

    created() {
        syncProps(this, ["content", "placement", "trigger", "disabled"])

        let bubble = document.createElement("div")
        bubble.className = "ui-tooltip-bubble ui-tooltip-" + this.ui.placement
        bubble.style.display = "none"
        bubble.setAttribute("role", "tooltip")
        document.body.appendChild(bubble)
        this.__bubble = bubble

        // 气泡挂在 body 上：滚动与窗口变化都要重新算，否则会飘
        this.__follow = () => {
            if (this.visible) this.reposition()
        }
        window.addEventListener("scroll", this.__follow, true)
        window.addEventListener("resize", this.__follow)

        // 点外部收起（仅 click 触发时有必要，hover 时无害）
        this.__outside = (event: Event) => {
            if (this.__el.contains(event.target as Node) || bubble.contains(event.target as Node)) return
            this.hideTip()
        }
        document.addEventListener("click", this.__outside, true)

        // 注意：watcher 是 defineProperty，同一个 key 再挂一次会覆盖前一个监听。
        // syncProps 已经挂了 content / placement，所以这里要顺手把 ui 同步过去，
        // 不然气泡会读到旧值（这个坑在 Select / Progress 之外第一次踩到）。
        watcher(this._props, "content", () => {
            this.ui.content = this._props.content
            if (this.visible) this.reposition()
        })
        watcher(this._props, "placement", () => {
            this.ui.placement = this._props.placement
            if (this.visible) this.reposition()
        })
    },

    beforeDestroy() {
        window.removeEventListener("scroll", this.__follow, true)
        window.removeEventListener("resize", this.__follow)
        document.removeEventListener("click", this.__outside, true)

        if (this.__bubble && this.__bubble.parentNode) this.__bubble.parentNode.removeChild(this.__bubble)
    }
})

/** 上下放不下就换上下，左右放不下就换左右 */
function resolvePlacement(placement: string, host: any, tip: any) {
    let space = {
        top: host.top,
        bottom: viewportHeight() - host.bottom,
        left: host.left,
        right: viewportWidth() - host.right
    }

    let opposite: any = { top: "bottom", bottom: "top", left: "right", right: "left" }
    let need = {}

    need.top = tip.height + GAP
    need.bottom = tip.height + GAP
    need.left = tip.width + GAP
    need.right = tip.width + GAP

    if (space[placement] >= need[placement]) return placement
    if (space[opposite[placement]] >= need[opposite[placement]]) return opposite[placement]
    return placement
}

function viewportWidth() {
    return window.innerWidth || document.documentElement.clientWidth || 0
}

function viewportHeight() {
    return window.innerHeight || document.documentElement.clientHeight || 0
}
