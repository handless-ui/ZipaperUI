# [ZipaperUI](https://github.com/handless-ui/ZipaperUI)

为 [Zipaper](https://github.com/oi-contrib/Zipaper) 开发的组件库：先有开关、单选、多选三件套，再补上按钮、图标、标签、徽标、间距、分割线、输入框、多行输入、数字输入、滑块、评分、分段控制器、表单、搜索框、上传、选择器，然后是加载、进度、骨架屏、空状态、提示、弹窗、抽屉、文字提示，接着是卡片、头像、数值、列表、折叠面板、表格、时间线，最后是面包屑、分页、步骤条、标签页、下拉菜单，一共三十九个组件、一个命令式的 `toast()` 和一份默认主题。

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

三十九个组件、一个 `toast()`、一份默认主题（压缩后约 12.2 KB）、零额外运行时。全部通过 `z-model` 双向绑定，不绑定任何构建工具。

## 安装

```
npm install --save zipaper zipaper-ui
```

`zipaper` 是 peerDependency（`>=0.6.0-alpha.0 <1.0.0`），需要宿主项目自己持有它。

**样式是必需项**：组件在 DOM 上只输出 `ui-switch on`、`ui-radio checked` 这类状态类，本身不带任何样式，必须引入主题文件。

```js
import "zipaper-ui/dist/index.css"
```

## 不打包，直接用

```html
<link rel="stylesheet" href="https://unpkg.com/zipaper-ui/dist/index.css">

<script src="https://unpkg.com/zipaper@0.6.0-alpha.2/dist/Zipaper.min.js"></script>
<script src="https://unpkg.com/zipaper-ui/dist/zipaper-ui.iife.js"></script>

<script>
    // 全局名：Zipaper、ZipaperUI
    const { UiSwitch } = ZipaperUI;
</script>
```

CDN 上的 `zipaper-ui` 取最新正式版（地址不写版本号）；`zipaper` 需要锁 `0.6.0-alpha.2`，与 peer 范围一致。

## 文档

完整文档在 [docs/index.html](https://handless-ui.github.io/ZipaperUI/)，浏览器直接打开即可（也可以用任意静态服务器托管）：

- [安装与引入](https://handless-ui.github.io/ZipaperUI/guide/installation.html)
- [样式与定制](https://handless-ui.github.io/ZipaperUI/guide/styling.html)
- [更新日志](https://handless-ui.github.io/ZipaperUI/guide/changelog.html)

文档里的示例是真跑的组件（本地读 `dist/`，线上走 CDN），不是截图。

改文档在 `apis/`（见 [`apis/README.md`](./apis/README.md)），本地预览 `npm run docs:dev` 后打开 <http://localhost:20001/docs/>。

## 组件

按分类归纳，完整索引见 [组件总览](https://handless-ui.github.io/ZipaperUI/components/index.html)。

| 分类 | 组件 | 标签 | 绑定值 | 文档 |
| --- | --- | --- | --- | --- |
| 基础 | Button 按钮 | `ui-button` | — | [Button](https://handless-ui.github.io/ZipaperUI/components/button.html) |
| 基础 | Icon 图标 | `ui-icon` | — | [Icon](https://handless-ui.github.io/ZipaperUI/components/icon.html) |
| 基础 | Tag 标签 | `ui-tag` | — | [Tag](https://handless-ui.github.io/ZipaperUI/components/tag.html) |
| 基础 | Badge 徽标 | `ui-badge` | `number` | [Badge](https://handless-ui.github.io/ZipaperUI/components/badge.html) |
| 布局 | Space 间距 | `ui-space` | — | [Space](https://handless-ui.github.io/ZipaperUI/components/space.html) |
| 布局 | Divider 分割线 | `ui-divider` | — | [Divider](https://handless-ui.github.io/ZipaperUI/components/divider.html) |
| 表单录入 | Input 输入框 | `ui-input` | `string` | [Input](https://handless-ui.github.io/ZipaperUI/components/input.html) |
| 表单录入 | Textarea 多行输入 | `ui-textarea` | `string` | [Textarea](https://handless-ui.github.io/ZipaperUI/components/textarea.html) |
| 表单录入 | InputNumber 数字输入 | `ui-input-number` | `number` | [InputNumber](https://handless-ui.github.io/ZipaperUI/components/input-number.html) |
| 表单录入 | Slider 滑块 | `ui-slider` | `number` | [Slider](https://handless-ui.github.io/ZipaperUI/components/slider.html) |
| 表单录入 | Rate 评分 | `ui-rate` | `number` | [Rate](https://handless-ui.github.io/ZipaperUI/components/rate.html) |
| 表单录入 | Form / FormItem | `ui-form` / `ui-form-item` | — | [Form](https://handless-ui.github.io/ZipaperUI/components/form.html) |
| 表单录入 | Search 搜索框 | `ui-search` | `string` | [Search](https://handless-ui.github.io/ZipaperUI/components/search.html) |
| 表单录入 | Upload 上传 | `ui-upload` | — | [Upload](https://handless-ui.github.io/ZipaperUI/components/upload.html) |
| 表单录入 | Select 选择器 | `ui-select` / `ui-option` | `string` | [Select](https://handless-ui.github.io/ZipaperUI/components/select.html) |
| 选择 | Switch 开关 | `ui-switch` | `boolean` | [Switch](https://handless-ui.github.io/ZipaperUI/components/switch.html) |
| 选择 | RadioGroup / Radio | `ui-radio-group` / `ui-radio` | `string` | [Radio](https://handless-ui.github.io/ZipaperUI/components/radio.html) |
| 选择 | CheckGroup / Check | `ui-check-group` / `ui-check` | `string[]` | [Check](https://handless-ui.github.io/ZipaperUI/components/check.html) |
| 选择 | Segmented / SegmentedItem | `ui-segmented` / `ui-segmented-item` | `string` | [Segmented](https://handless-ui.github.io/ZipaperUI/components/segmented.html) |
| 反馈 | Toast 轻提示 | `toast()` | — | [Toast](https://handless-ui.github.io/ZipaperUI/components/toast.html) |
| 反馈 | Modal 弹窗 | `ui-modal` | — | [Modal](https://handless-ui.github.io/ZipaperUI/components/modal.html) |
| 反馈 | Drawer 抽屉 | `ui-drawer` | — | [Drawer](https://handless-ui.github.io/ZipaperUI/components/drawer.html) |
| 反馈 | Loading 加载 | `ui-loading` | — | [Loading](https://handless-ui.github.io/ZipaperUI/components/loading.html) |
| 反馈 | Progress 进度条 | `ui-progress` | `number` | [Progress](https://handless-ui.github.io/ZipaperUI/components/progress.html) |
| 反馈 | Skeleton 骨架屏 | `ui-skeleton` | — | [Skeleton](https://handless-ui.github.io/ZipaperUI/components/skeleton.html) |
| 反馈 | Empty 空状态 | `ui-empty` | — | [Empty](https://handless-ui.github.io/ZipaperUI/components/empty.html) |
| 反馈 | Tooltip 文字提示 | `ui-tooltip` | — | [Tooltip](https://handless-ui.github.io/ZipaperUI/components/tooltip.html) |
| 数据展示 | Card 卡片 | `ui-card` | — | [Card](https://handless-ui.github.io/ZipaperUI/components/card.html) |
| 数据展示 | Avatar 头像 | `ui-avatar` | — | [Avatar](https://handless-ui.github.io/ZipaperUI/components/avatar.html) |
| 数据展示 | Statistic 数值 | `ui-statistic` | `number` | [Statistic](https://handless-ui.github.io/ZipaperUI/components/statistic.html) |
| 数据展示 | List / ListItem | `ui-list` / `ui-list-item` | — | [List](https://handless-ui.github.io/ZipaperUI/components/list.html) |
| 数据展示 | Collapse / CollapseItem | `ui-collapse` / `ui-collapse-item` | — | [Collapse](https://handless-ui.github.io/ZipaperUI/components/collapse.html) |
| 数据展示 | Table / TableHead / TableRow / TableTh / TableTd | `ui-table` / `ui-table-head` / `ui-table-row` / `ui-table-th` / `ui-table-td` | — | [Table](https://handless-ui.github.io/ZipaperUI/components/table.html) |
| 数据展示 | Timeline / TimelineItem | `ui-timeline` / `ui-timeline-item` | — | [Timeline](https://handless-ui.github.io/ZipaperUI/components/timeline.html) |
| 导航 | Breadcrumb / BreadcrumbItem | `ui-breadcrumb` / `ui-breadcrumb-item` | — | [Breadcrumb](https://handless-ui.github.io/ZipaperUI/components/breadcrumb.html) |
| 导航 | Pagination 分页 | `ui-pagination` | `number` | [Pagination](https://handless-ui.github.io/ZipaperUI/components/pagination.html) |
| 导航 | Steps / Step | `ui-steps` / `ui-step` | — | [Steps](https://handless-ui.github.io/ZipaperUI/components/steps.html) |
| 导航 | Tabs / Tab | `ui-tabs` / `ui-tab` | `number` | [Tabs](https://handless-ui.github.io/ZipaperUI/components/tabs.html) |
| 导航 | Dropdown / DropdownItem | `ui-dropdown` / `ui-dropdown-item` | `boolean` | [Dropdown](https://handless-ui.github.io/ZipaperUI/components/dropdown.html) |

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
