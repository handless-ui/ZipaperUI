# [ZipaperUI](https://github.com/handless-ui/ZipaperUI)

为 [Zipaper](https://github.com/oi-contrib/Zipaper) 开发的组件库：先把开关、单选、多选这「选择三件套」做扎实 —— `ui-switch` 两态切换、`ui-radio-group` / `ui-radio` 互斥选择、`ui-check-group` / `ui-check` 多选集合，再加一份默认主题。

<p>
    <a href="https://zxl20070701.github.io/toolbox/#/npm-download?packages=zipaper-ui&interval=7">
        <img src="https://img.shields.io/npm/dm/zipaper-ui.svg" alt="downloads">
    </a>
    <a href="https://www.npmjs.com/package/zipaper-ui">
        <img src="https://img.shields.io/npm/v/zipaper-ui.svg" alt="Version">
    </a>
    <a href="https://github.com/handless-ui/ZipaperUI" target='_blank'>
        <img alt="GitHub repo stars" src="https://img.shields.io/github/stars/handless-ui/ZipaperUI?style=social">
    </a>
</p>

<img src="https://nodei.co/npm/zipaper-ui.png?downloads=true&amp;downloadRank=true&amp;stars=true" alt="NPM">

三个组件、一份默认主题、零额外运行时。全部通过 `z-model` 双向绑定，不绑定任何构建工具。

## 安装

```
npm install --save zipaper zipaper-ui
```

`zipaper` 是 peerDependency（`^0.2.0`），需要宿主项目自己持有它。

**样式是必需项**：组件在 DOM 上只输出 `ui-switch on`、`ui-radio checked`、`ui-check checked` 这类状态类，本身不带任何样式，必须引入主题文件。

```js
import "zipaper-ui/dist/index.css"
```

## 不打包，直接用

```html
<link rel="stylesheet" href="https://unpkg.com/zipaper-ui/dist/index.css">

<script src="https://unpkg.com/zipaper@0.2.0/dist/Zipaper.min.js"></script>
<script src="https://unpkg.com/zipaper-ui/dist/zipaper-ui.iife.js"></script>

<script>
    // 全局名：Zipaper、ZipaperUI
    const { UiSwitch } = ZipaperUI;
</script>
```

CDN 上的 `zipaper-ui` 取最新正式版（地址不写版本号）；`zipaper` 需要锁 `0.2.0`，与 peer 范围一致。

## 文档

完整文档在 [docs/index.html](https://handless-ui.github.io/ZipaperUI/index.html)，浏览器直接打开即可（也可以用任意静态服务器托管）：

- [安装与引入](https://handless-ui.github.io/ZipaperUI/guide/installation.html)
- [样式与定制](https://handless-ui.github.io/ZipaperUI/guide/styling.html)
- [更新日志](https://handless-ui.github.io/ZipaperUI/guide/changelog.html)

文档里的示例是真跑的组件（本地读 `dist/`，线上走 CDN），不是截图。

改文档在 `apis/`（见 [`apis/README.md`](./apis/README.md)），本地预览 `npm run docs:dev` 后打开 <http://localhost:20001/docs/>。

## 组件

| 分类 | 组件 | 标签 | 绑定值 | 文档 |
| --- | --- | --- | --- | --- |
| 选择 | Switch 开关 | `ui-switch` | `boolean` | [Switch](https://handless-ui.github.io/ZipaperUI/components/switch.html) |
| 选择 | RadioGroup / Radio | `ui-radio-group` / `ui-radio` | `string` | [Radio](https://handless-ui.github.io/ZipaperUI/components/radio.html) |
| 选择 | CheckGroup / Check | `ui-check-group` / `ui-check` | `string[]` | [Check](https://handless-ui.github.io/ZipaperUI/components/check.html) |

分类结构已经预留：基础、布局、表单录入、选择、反馈、数据展示、导航、工具，加组件时按分类归位即可（见 [`apis/README.md`](./apis/README.md) 的 front-matter 说明）。

一个最小例子：

```js
import { createApp, defineElement, ref } from "zipaper"
import { UiSwitch } from "zipaper-ui"
import "zipaper-ui/dist/index.css"

const App = defineElement({
    template: [
        { name: "ui-switch", attr: { "z-model": "open" }, children: [] }
    ],
    data() {
        return { open: ref(false) }
    }
})

createApp(App)
    .component("ui-switch", UiSwitch)
    .mount(document.getElementById("root"))
```

## 版权

MIT License

Copyright (c) [zxl20070701](https://zxl20070701.github.io/notebook/home.html) 走一步，再走一步