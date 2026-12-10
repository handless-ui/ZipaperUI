import { watcher } from "zipaper"

/**
 * 把 props 镜像到响应式的 ui 状态上。
 *
 * Zipaper 的 props 是普通对象，改了不会触发重新渲染；组件想"跟着 props 变"，
 * 必须用 watcher 转成自己能监听到的变化。这里把这套样板收成一行调用。
 */
export function syncProps(instance: any, keys: string[]) {
    for (let key of keys) {
        instance.ui[key] = instance._props[key]
        watcher(instance._props, key, () => {
            instance.ui[key] = instance._props[key]
        })
    }
}

/**
 * 布尔 props 归一化。
 *
 * 框架里判断"有没有传"靠 `key in attr`，所以传 `disabled="false"` 会拿到字符串 "false"，
 * 直接当条件用就是真值。组件内部统一过一遍这个函数，用户写 false 才真的等于 false。
 */
export function toBool(value: any) {
    if (value === "false" || value === false || value == null) return false
    return !!value
}
