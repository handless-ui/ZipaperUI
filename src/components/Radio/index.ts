import "./index.scss"
import { createGroup } from "../../utils/createGroup"

let { Group, Item } = createGroup({
    mode: "single",
    name: "RadioGroup",
    groupClass: "ui-radio-group",
    itemClass: "ui-radio",
    iconClass: "ui-radio-icon"
})

export let UiRadioGroup = Group
export let UiRadio = Item
