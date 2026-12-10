import { defineElement, ref, reactive, watcher } from "zipaper"
import "./index.scss"
import { syncProps } from "../../utils/props"

export let UiSearch = defineElement({

    template: [{
        name: "span",
        attr: {
            "z-bind:class": "'ui-search ui-search-'+ui.size+(ui.disabled?' is-disabled':'')"
        },
        children: [{
            name: "i",
            attr: {
                class: "ui-search-icon",
                "z-on:click": function (this: any) {
                    if (this.ui.disabled) return
                    this.doSearch()
                }
            },
            children: []
        }, {
            name: "input",
            attr: {
                class: "ui-search-inner",
                "z-bind:type": "'search'",
                "z-bind:placeholder": "ui.placeholder",
                "z-model": "innerValue",
                "z-on:input": function (this: any, event: Event) {
                    let el = event.target as HTMLInputElement
                    event.stopPropagation()

                    if (this.ui.disabled) {
                        el.value = this.innerValue
                        return
                    }

                    this.innerValue = el.value
                    this.updateClear()
                    this.$emit("input", this.innerValue)
                },
                "z-on:keydown": function (this: any, event: KeyboardEvent) {
                    if (this.ui.disabled) return

                    if (event.key === "Enter") {
                        event.preventDefault()
                        this.doSearch()
                    }
                },
                "z-on:focus": function (this: any, event: Event) {
                    this.$emit("focus", event)
                },
                "z-on:blur": function (this: any, event: Event) {
                    this.$emit("blur", event)
                }
            },
            children: []
        }, {
            name: "i",
            attr: {
                class: "ui-search-clear",
                "z-show": "showClear",
                "z-on:click": function (this: any) {
                    this.innerValue = ""
                    this.updateClear()
                    this.$emit("input", "")
                    this.$emit("clear")
                }
            },
            children: ["×"]
        }]
    }],

    emits: ["input", "search", "clear", "focus", "blur"],

    props: {
        value: { default: "" },
        placeholder: { default: "搜索" },
        size: { default: "medium" },
        disabled: { default: false }
    },

    data() {
        return {
            ui: reactive({
                size: this._props.size,
                placeholder: this._props.placeholder,
                disabled: this._props.disabled
            }),
            innerValue: ref(this._props.value == null ? "" : String(this._props.value)),
            showClear: ref(false)
        }
    },

    methods: {
        updateClear() {
            this.showClear = !!(this.innerValue !== "" && !this.ui.disabled)
        },

        /** 回车、点放大镜都走这里，空值也照样抛，交给业务决定要不要拦 */
        doSearch() {
            if (this.ui.disabled) return
            this.$emit("search", this.innerValue)
        }
    },

    created() {
        syncProps(this, ["size", "placeholder", "disabled"])
        this.updateClear()

        watcher(this._props, "value", () => {
            let value = this._props.value == null ? "" : String(this._props.value)

            if (value !== this.innerValue) {
                this.innerValue = value
                this.updateClear()
            }
        })
        watcher(this._props, "disabled", () => this.updateClear())
    }
})
