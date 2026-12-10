import "./index.scss"
import { createGroup } from "../../utils/createGroup"

/**
 * 分段控制器：选中态在按钮上，由 Group 统一互斥。
 * 它和 Radio 共用一套工厂，只是不要前置图标。
 */
let { Group, Item } = createGroup({
    mode: "single",
    name: "ui-segmented",
    groupClass: "ui-segmented",
    itemClass: "ui-segmented-item"
})

export let UiSegmented = Group
export let UiSegmentedItem = Item
