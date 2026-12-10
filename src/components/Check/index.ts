import "./index.scss"
import { createGroup } from "../../utils/createGroup"

let { Group, Item } = createGroup({
    mode: "multiple",
    name: "CheckGroup",
    groupClass: "ui-check-group",
    itemClass: "ui-check",
    iconClass: "ui-check-icon"
})

export let UiCheckGroup = Group
export let UiCheck = Item
