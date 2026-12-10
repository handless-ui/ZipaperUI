import "./index.scss"

/**
 * Toast 没有组件形态：一个提示框没有插槽内容、没有绑定值，也不该占文档流，
 * 用命令式函数最省事。调用即创建节点挂到 body，到点自己摘掉。
 *
 * 之所以不用 z-show：它作用在宿主元素上，而 toast 一弹出就该是"创建 → 消失"，
 * 留一个 display:none 的空壳在 DOM 里没有意义。
 */

export interface ToastOptions {

    /** 停留毫秒数，0 表示不自动关闭 */
    duration?: number

    /** info / success / warning / error */
    type?: string

    /** 在提示文字上方显示的小标题 */
    title?: string

    /** 追加的自定义 class */
    className?: string
}

/** 同时最多堆 5 个，超了先把最早的那个收掉，避免霸屏 */
let MAX_TOAST = 5

let liveList: HTMLElement[] = []

/** 已经进入退场流程的不再重复处理 */
let closingSet = new WeakSet<HTMLElement>()

export function toast(message: string, options: ToastOptions = {}) {
    let duration = options.duration == null ? 2400 : options.duration
    let type = options.type || "info"

    let box = document.createElement("div")
    box.className = "ui-toast ui-toast-" + type + (options.className ? " " + options.className : "")
    box.setAttribute("role", "status")

    if (options.title) {
        let title = document.createElement("div")
        title.className = "ui-toast-title"
        title.textContent = options.title
        box.appendChild(title)
    }

    let text = document.createElement("div")
    text.className = "ui-toast-text"
    text.textContent = message
    box.appendChild(text)

    document.body.appendChild(box)
    liveList.push(box)

    while (liveList.length > MAX_TOAST) closeToast(liveList[0])

    let timer: any = null
    if (duration > 0) timer = setTimeout(() => closeToast(box), duration)

    function close() {
        if (timer) clearTimeout(timer)
        closeToast(box)
    }

    return { el: box, close }
}

/** 收掉一个提示：先加 .is-leaving 跑退场动画，动画结束再删节点 */
function closeToast(box: HTMLElement) {
    if (!box || closingSet.has(box)) return
    closingSet.add(box)

    let index = liveList.indexOf(box)
    if (index > -1) liveList.splice(index, 1)

    box.classList.add("is-leaving")

    setTimeout(() => {
        if (box.parentNode) box.parentNode.removeChild(box)
    }, 160)
}
