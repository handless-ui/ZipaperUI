import { defineElement, ref, reactive, watcher } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

/**
 * 模板没有 z-for，列表同样是定量节点：
 * 预生成 9 行，用 files.length 控制显示几行，超过 9 个文件请调 MAX_LIST。
 */
let MAX_LIST = 9

let rows: any[] = []
let names: string[] = []

for (let i = 0; i < MAX_LIST; i++) {
    let key = "name" + i
    names.push(key)

    rows.push({
        name: "div",
        attr: {
            class: "ui-upload-item",
            "z-show": "files.length>" + i
        },
        children: [{
            name: "span",
            attr: {
                class: "ui-upload-name",
                "z-bind": key
            },
            children: []
        }, {
            name: "i",
            attr: {
                class: "ui-upload-remove",
                "z-on:click": function (this: any, event: Event) {
                    event.stopPropagation()
                    if (this.ui.disabled) return
                    this.remove(i)
                }
            },
            children: ["×"]
        }]
    })
}

export let UiUpload = defineElement({

    template: [{
        name: "div",
        attr: {
            "z-bind:class": "'ui-upload'+(ui.disabled?' is-disabled':'')"
        },
        children: [{
            name: "input",
            attr: {
                class: "ui-upload-input",
                "z-bind:type": "'file'",
                "z-bind:accept": "ui.accept",
                "z-bind:multiple": "ui.multiple?'multiple':''",
                "z-on:change": function (this: any, event: Event) {
                    let el = event.target as HTMLInputElement
                    event.stopPropagation()

                    if (this.ui.disabled) {
                        el.value = ""
                        return
                    }

                    let picked = Array.prototype.slice.call(el.files || [])
                    this.addFiles(picked)

                    // 清掉 value，否则选同一个文件不会再触发 change
                    el.value = ""
                }
            },
            children: []
        }, {
            name: "div",
            attr: {
                class: "ui-upload-trigger",
                "z-on:click": function (this: any) {
                    if (this.ui.disabled) return
                    this.__el.querySelector(".ui-upload-input").click()
                }
            },
            children: [{
                name: "slot",
                attr: {},
                children: []
            }]
        }, {
            name: "div",
            attr: {
                class: "ui-upload-list",
                "z-show": "countText"
            },
            children: rows
        }, {
            name: "div",
            attr: {
                class: "ui-upload-count",
                "z-show": "countText",
                "z-bind": "countText"
            },
            children: []
        }]
    }],

    emits: ["change", "exceed"],

    props: {
        accept: { default: "" },
        multiple: { default: false },
        disabled: { default: false },
        maxcount: { default: 0 }
    },

    data() {
        let data: any = {
            ui: reactive({
                accept: this._props.accept,
                multiple: this._props.multiple,
                disabled: this._props.disabled,
                maxcount: this._props.maxcount
            }),
            files: ref([]),
            countText: ref("")
        }

        for (let key of names) data[key] = ref("")

        return data
    },

    methods: {

        /** 把新选的文件追加进列表，超出上限的部分丢弃并抛 exceed */
        addFiles(picked: File[]) {
            let list: any[] = (this.files || []).slice()
            let max = Number(this.ui.maxcount)

            for (let file of picked) {
                if (max > 0 && list.length >= max) {
                    this.$emit("exceed", { max: max, rejected: file.name })
                    continue
                }
                list.push({
                    name: file.name,
                    size: file.size,
                    raw: file
                })
            }

            this.files = list
            this.refresh()
            this.$emit("change", list)
        },

        remove(index: number) {
            let list: any[] = (this.files || []).slice()
            list.splice(index, 1)
            this.files = list
            this.refresh()
            this.$emit("change", list)
        },

        /** 行文本与计数都从这里同步，避免两处各写一遍 */
        refresh() {
            let list: any[] = this.files || []

            for (let i = 0; i < MAX_LIST; i++) {
                let item = list[i]
                this["name" + i] = item ? item.name + " · " + formatSize(item.size) : ""
            }

            this.countText = list.length ? "已选 " + list.length + " 个文件" : ""
        }
    },

    created() {
        syncProps(this, ["accept", "multiple", "disabled", "maxcount"])
        this.refresh()
    }
})

/** 字节转成好读的单位，只用于展示 */
function formatSize(size: number) {
    if (!size) return "0 B"
    if (size < 1024) return size + " B"
    if (size < 1024 * 1024) return (size / 1024).toFixed(1) + " KB"
    return (size / 1024 / 1024).toFixed(1) + " MB"
}
