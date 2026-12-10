/* ZipaperUI 文档 demo —— 真实 zipaper + zipaper-ui 构建产物
 * Zipaper 的 template 必须是 vnode 数组，这里在运行时把 HTML 转成数组，
 * 这样文档里的示例代码与实际渲染结构保持一致。
 */
(function () {
    "use strict";

    if (typeof Zipaper === "undefined" || typeof ZipaperUI === "undefined") {
        console.warn("[docs] runtime not ready");
        return;
    }

    /* HTML → Zipaper vnode 数组：[{name, attr, children}]，文本即字符串 */
    function parse(html) {
        var holder = document.createElement("template");
        holder.innerHTML = html;

        function walk(nodes) {
            var out = [];
            Array.prototype.forEach.call(nodes, function (node) {
                if (node.nodeType === 3) {
                    var text = node.textContent.trim();
                    if (text) out.push(text);
                    return;
                }
                if (node.nodeType !== 1) return;

                var attr = {};
                Array.prototype.forEach.call(node.attributes, function (a) {
                    attr[a.name] = a.value;
                });
                out.push({
                    name: node.tagName.toLowerCase(),
                    attr: attr,
                    children: walk(node.childNodes)
                });
            });
            return out;
        }

        return walk(holder.content.childNodes);
    }

    function mount(selector, template, data) {
        var el = document.querySelector(selector);
        if (!el) return;

        var App = Zipaper.defineElement({
            // 已经是 vnode 数组（需要写函数回调的 demo）就不再解析 HTML
            template: Array.isArray(template) ? template : parse(template),
            data: data
        });

        Zipaper.createApp(App)
            .component("ui-button", ZipaperUI.UiButton)
            .component("ui-icon", ZipaperUI.UiIcon)
            .component("ui-tag", ZipaperUI.UiTag)
            .component("ui-badge", ZipaperUI.UiBadge)
            .component("ui-space", ZipaperUI.UiSpace)
            .component("ui-divider", ZipaperUI.UiDivider)
            .component("ui-input", ZipaperUI.UiInput)
            .component("ui-textarea", ZipaperUI.UiTextarea)
            .component("ui-input-number", ZipaperUI.UiInputNumber)
            .component("ui-slider", ZipaperUI.UiSlider)
            .component("ui-rate", ZipaperUI.UiRate)
            .component("ui-segmented", ZipaperUI.UiSegmented)
            .component("ui-segmented-item", ZipaperUI.UiSegmentedItem)
            .component("ui-form", ZipaperUI.UiForm)
            .component("ui-form-item", ZipaperUI.UiFormItem)
            .component("ui-search", ZipaperUI.UiSearch)
            .component("ui-upload", ZipaperUI.UiUpload)
            .component("ui-select", ZipaperUI.UiSelect)
            .component("ui-option", ZipaperUI.UiOption)
            .component("ui-modal", ZipaperUI.UiModal)
            .component("ui-drawer", ZipaperUI.UiDrawer)
            .component("ui-loading", ZipaperUI.UiLoading)
            .component("ui-progress", ZipaperUI.UiProgress)
            .component("ui-skeleton", ZipaperUI.UiSkeleton)
            .component("ui-empty", ZipaperUI.UiEmpty)
            .component("ui-tooltip", ZipaperUI.UiTooltip)
            .component("ui-switch", ZipaperUI.UiSwitch)
            .component("ui-radio-group", ZipaperUI.UiRadioGroup)
            .component("ui-radio", ZipaperUI.UiRadio)
            .component("ui-check-group", ZipaperUI.UiCheckGroup)
            .component("ui-check", ZipaperUI.UiCheck)
            .component("ui-card", ZipaperUI.UiCard)
            .component("ui-avatar", ZipaperUI.UiAvatar)
            .component("ui-statistic", ZipaperUI.UiStatistic)
            .component("ui-list", ZipaperUI.UiList)
            .component("ui-list-item", ZipaperUI.UiListItem)
            .component("ui-collapse", ZipaperUI.UiCollapse)
            .component("ui-collapse-item", ZipaperUI.UiCollapseItem)
            .component("ui-breadcrumb", ZipaperUI.UiBreadcrumb)
            .component("ui-breadcrumb-item", ZipaperUI.UiBreadcrumbItem)
            .component("ui-pagination", ZipaperUI.UiPagination)
            .component("ui-steps", ZipaperUI.UiSteps)
            .component("ui-step", ZipaperUI.UiStep)
            .component("ui-tabs", ZipaperUI.UiTabs)
            .component("ui-tab", ZipaperUI.UiTab)
            .component("ui-table", ZipaperUI.UiTable)
            .component("ui-table-head", ZipaperUI.UiTableHead)
            .component("ui-table-row", ZipaperUI.UiTableRow)
            .component("ui-table-th", ZipaperUI.UiTableTh)
            .component("ui-table-td", ZipaperUI.UiTableTd)
            .component("ui-timeline", ZipaperUI.UiTimeline)
            .component("ui-timeline-item", ZipaperUI.UiTimelineItem)
            .component("ui-dropdown", ZipaperUI.UiDropdown)
            .component("ui-dropdown-item", ZipaperUI.UiDropdownItem)
            .mount(el);
    }

    var ref = Zipaper.ref;

    /* ---------------------------------------------------------------- switch */

    mount('[data-demo="switch"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">通知与更新</div>' +
        '    <div class="sub">ui-switch · z-model 绑定布尔值</div>' +
        '    <div class="row">' +
        '      <div><div class="t">推送通知</div><div class="h">接收订单与系统消息</div></div>' +
        '      <ui-switch z-model="push"></ui-switch>' +
        '    </div>' +
        '    <div class="row">' +
        '      <div><div class="t">每日摘要</div><div class="h">每天 09:00 发送一次</div></div>' +
        '      <ui-switch z-model="digest"></ui-switch>' +
        '    </div>' +
        '    <div class="readout">push = <b z-bind="push ? \'true\' : \'false\'"></b> ／ digest = <b z-bind="digest ? \'true\' : \'false\'"></b></div>' +
        '  </div>' +
        '</div>',
        function () {
            return { push: ref(true), digest: ref(false) };
        });

    /* ----------------------------------------------------------------- radio */

    mount('[data-demo="radio"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">结算</div>' +
        '    <div class="sub">ui-radio-group · 初始值 express</div>' +
        '    <ui-radio-group z-model="ship">' +
        '      <div class="row"><div class="t"><ui-radio value="standard">标准配送 · 3–5 天</ui-radio></div></div>' +
        '      <div class="row"><div class="t"><ui-radio value="express">加急配送 · 明天送达</ui-radio></div></div>' +
        '      <div class="row"><div class="t"><ui-radio value="pickup">到店自提 · 今天可取</ui-radio></div></div>' +
        '    </ui-radio-group>' +
        '    <div class="readout">ship = <b z-bind="ship"></b></div>' +
        '  </div>' +
        '</div>',
        function () {
            return { ship: ref("express") };
        });

    /* ----------------------------------------------------------------- check */

    mount('[data-demo="check"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">内容偏好</div>' +
        '    <div class="sub">ui-check-group · 初始值 ["tech","design"]</div>' +
        '    <ui-check-group z-model="interests">' +
        '      <div class="row"><div class="t"><ui-check value="tech">科技</ui-check></div></div>' +
        '      <div class="row"><div class="t"><ui-check value="design">设计</ui-check></div></div>' +
        '      <div class="row"><div class="t"><ui-check value="reading">阅读</ui-check></div></div>' +
        '      <div class="row"><div class="t"><ui-check value="travel">旅行</ui-check></div></div>' +
        '    </ui-check-group>' +
        '    <div class="readout">interests = <b z-bind="interests"></b></div>' +
        '  </div>' +
        '</div>',
        function () {
            return { interests: ref(["tech", "design"]) };
        });

    /* ------------------------------------------------------ 基础件（P0） */

    mount('[data-demo="button"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">按钮</div>' +
        '    <div class="sub">ui-button · type 决定配色，size 决定高度</div>' +
        '    <ui-space size="10">' +
        '      <ui-button type="primary">主要按钮</ui-button>' +
        '      <ui-button>默认按钮</ui-button>' +
        '      <ui-button type="ghost">次要按钮</ui-button>' +
        '      <ui-button type="danger">危险按钮</ui-button>' +
        '    </ui-space>' +
        '    <div class="row"><div class="t">尺寸</div>' +
        '      <ui-space size="8">' +
        '        <ui-button size="small">小</ui-button>' +
        '        <ui-button size="medium">中</ui-button>' +
        '        <ui-button size="large">大</ui-button>' +
        '      </ui-space>' +
        '    </div>' +
        '    <div class="row"><div class="t">状态</div>' +
        '      <ui-space size="8">' +
        '        <ui-button type="primary" loading="true">提交中</ui-button>' +
        '        <ui-button disabled="true">已禁用</ui-button>' +
        '      </ui-space>' +
        '    </div>' +
        '  </div>' +
        '</div>',
        function () { return {}; });

    mount('[data-demo="icon"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">图标</div>' +
        '    <div class="sub">ui-icon · 纯 CSS 绘制，颜色跟随 currentColor</div>' +
        '    <ui-space size="14">' +
        '      <ui-icon name="close"></ui-icon>' +
        '      <ui-icon name="check"></ui-icon>' +
        '      <ui-icon name="plus"></ui-icon>' +
        '      <ui-icon name="minus"></ui-icon>' +
        '      <ui-icon name="search"></ui-icon>' +
        '    </ui-space>' +
        '    <ui-space size="14">' +
        '      <ui-icon name="arrow-left"></ui-icon>' +
        '      <ui-icon name="arrow-right"></ui-icon>' +
        '      <ui-icon name="arrow-up"></ui-icon>' +
        '      <ui-icon name="arrow-down"></ui-icon>' +
        '    </ui-space>' +
        '    <div class="row"><div class="t">尺寸与颜色</div>' +
        '      <ui-space size="12">' +
        '        <ui-icon name="check" size="14"></ui-icon>' +
        '        <ui-icon name="check" size="20"></ui-icon>' +
        '        <ui-icon name="check" size="28" color="#ff3b30"></ui-icon>' +
        '      </ui-space>' +
        '    </div>' +
        '  </div>' +
        '</div>',
        function () { return {}; });

    mount('[data-demo="tag"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">标签</div>' +
        '    <div class="sub">ui-tag · 五种语义色，可关闭时右侧带 ×</div>' +
        '    <ui-space size="8">' +
        '      <ui-tag>默认</ui-tag>' +
        '      <ui-tag color="primary">主要</ui-tag>' +
        '      <ui-tag color="success">成功</ui-tag>' +
        '      <ui-tag color="warning">警告</ui-tag>' +
        '      <ui-tag color="danger">危险</ui-tag>' +
        '    </ui-space>' +
        '    <div class="row" z-show="!removed">' +
        '      <div class="t"><ui-tag color="primary" closable="true" z-on:close="closeTag">点 × 关掉我</ui-tag></div>' +
        '    </div>' +
        '    <div class="readout">removed = <b z-bind="removed ? \'true\' : \'false\'"></b></div>' +
        '  </div>' +
        '</div>',
        function () {
            return {
                removed: ref(false),
                closeTag: function () { this.removed = true; }
            };
        });

    mount('[data-demo="badge"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">徽标</div>' +
        '    <div class="sub">ui-badge · 超过 max 显示 99+</div>' +
        '    <ui-space size="18">' +
        '      <ui-badge value="5">消息</ui-badge>' +
        '      <ui-badge value="120">通知</ui-badge>' +
        '      <ui-badge value="3" dot="true">小红点</ui-badge>' +
        '      <ui-badge value="8" color="#1a9e4b">自定义</ui-badge>' +
        '    </ui-space>' +
        '  </div>' +
        '</div>',
        function () { return {}; });

    mount('[data-demo="space"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">间距</div>' +
        '    <div class="sub">ui-space · size 写进 gap</div>' +
        '    <ui-space size="6">' +
        '      <ui-button size="small">间距 6</ui-button>' +
        '      <ui-button size="small">间距 6</ui-button>' +
        '      <ui-button size="small">间距 6</ui-button>' +
        '    </ui-space>' +
        '    <ui-space size="16">' +
        '      <ui-button size="small" type="ghost">间距 16</ui-button>' +
        '      <ui-button size="small" type="ghost">间距 16</ui-button>' +
        '    </ui-space>' +
        '    <div class="row"><div class="t">竖排</div>' +
        '      <ui-space size="8" direction="column">' +
        '        <ui-button type="ghost" block="true">第一行</ui-button>' +
        '        <ui-button type="ghost" block="true">第二行</ui-button>' +
        '      </ui-space>' +
        '    </div>' +
        '  </div>' +
        '</div>',
        function () { return {}; });

    mount('[data-demo="divider"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">分割线</div>' +
        '    <div class="sub">ui-divider · 横线、虚线、带文字</div>' +
        '    <div class="t">常规</div>' +
        '    <ui-divider></ui-divider>' +
        '    <div class="t">虚线</div>' +
        '    <ui-divider dashed="true"></ui-divider>' +
        '    <div class="t">带文字</div>' +
        '    <ui-divider text="高级设置"></ui-divider>' +
        '    <div class="t">竖线<ui-divider direction="vertical"></ui-divider>贴在文字中间</div>' +
        '  </div>' +
        '</div>',
        function () { return {}; });

    mount('[data-demo="input"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">输入框</div>' +
        '    <div class="sub">ui-input · z-model 双向绑定字符串</div>' +
        '    <ui-input z-model="keyword" placeholder="输入点什么" clearable="true"></ui-input>' +
        '    <ui-input z-model="locked" value="不可编辑" disabled="true" size="small"></ui-input>' +
        '    <div class="readout">keyword = <b z-bind="keyword"></b></div>' +
        '  </div>' +
        '</div>',
        function () {
            return {
                keyword: ref(""),
                locked: ref("不可编辑")
            };
        });

    mount('[data-demo="textarea"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">多行输入</div>' +
        '    <div class="sub">ui-textarea · 上限 40 字，右下角实时计数</div>' +
        '    <div class="t">备注</div>' +
        '    <ui-textarea z-model="remark" rows="4" maxlength="40" showcount="true" placeholder="补充说明"></ui-textarea>' +
        '    <div class="readout">remark = <b z-bind="remark"></b></div>' +
        '    <div class="t">禁用</div>' +
        '    <ui-textarea value="已提交，不可修改" rows="2" disabled="true"></ui-textarea>' +
        '  </div>' +
        '</div>',
        function () {
            return { remark: ref("") };
        });

    mount('[data-demo="input-number"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">数字输入</div>' +
        '    <div class="sub">ui-input-number · min 1 / max 9 / step 2</div>' +
        '    <div class="row"><div class="t">购买数量</div>' +
        '      <ui-input-number z-model="count" min="1" max="9" step="2"></ui-input-number>' +
        '    </div>' +
        '    <div class="readout">count = <b z-bind="count"></b></div>' +
        '    <div class="row"><div class="t">禁用</div>' +
        '      <ui-input-number value="3" disabled="true"></ui-input-number>' +
        '    </div>' +
        '  </div>' +
        '</div>',
        function () {
            return { count: ref(1) };
        });

    mount('[data-demo="slider"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">滑块</div>' +
        '    <div class="sub">ui-slider · 拖出来的值是 number</div>' +
        '    <div class="t">音量</div>' +
        '    <ui-slider z-model="volume" min="0" max="100" step="10"></ui-slider>' +
        '    <div class="readout">volume = <b z-bind="volume"></b></div>' +
        '    <div class="t">禁用</div>' +
        '    <ui-slider value="40" disabled="true"></ui-slider>' +
        '  </div>' +
        '</div>',
        function () {
            return { volume: ref(40) };
        });

    mount('[data-demo="rate"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">评分</div>' +
        '    <div class="sub">ui-rate · allowclear 再点一次归零</div>' +
        '    <div class="row"><div class="t">满意度</div>' +
        '      <ui-rate z-model="score" count="5" allowclear="true"></ui-rate>' +
        '    </div>' +
        '    <div class="readout">score = <b z-bind="score"></b></div>' +
        '    <div class="row"><div class="t">禁用</div>' +
        '      <ui-rate value="4" disabled="true"></ui-rate>' +
        '    </div>' +
        '  </div>' +
        '</div>',
        function () {
            return { score: ref(0) };
        });

    mount('[data-demo="segmented"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">分段控制器</div>' +
        '    <div class="sub">ui-segmented · 和 Radio 共用一套互斥逻辑</div>' +
        '    <ui-segmented z-model="period" >' +
        '      <ui-segmented-item value="day">日</ui-segmented-item>' +
        '      <ui-segmented-item value="week">周</ui-segmented-item>' +
        '      <ui-segmented-item value="month">月</ui-segmented-item>' +
        '    </ui-segmented>' +
        '    <div class="readout">period = <b z-bind="period"></b></div>' +
        '  </div>' +
        '</div>',
        function () {
            return { period: ref("week") };
        });

    mount('[data-demo="form"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">表单</div>' +
        '    <div class="sub">ui-form / ui-form-item · 值一变就校验</div>' +
        '    <ui-form labelwidth="72">' +
        '      <ui-form-item label="用户名" prop="name" required="true" z-model="name">' +
        '        <ui-input z-model="name" placeholder="必填" size="small"></ui-input>' +
        '      </ui-form-item>' +
        '      <ui-form-item label="邮箱" prop="mail" z-model="mail" pattern="^\\S+@\\S+\\.\\S+$" message="邮箱格式不对">' +
        '        <ui-input z-model="mail" placeholder="name@example.com" size="small"></ui-input>' +
        '      </ui-form-item>' +
        '      <ui-form-item label="年龄" prop="age" min="18" max="60" z-model="age">' +
        '        <ui-input-number z-model="age" min="0" max="99"></ui-input-number>' +
        '      </ui-form-item>' +
        '    </ui-form>' +
        '    <div class="readout">name = <b z-bind="name"></b> · mail = <b z-bind="mail"></b></div>' +
        '  </div>' +
        '</div>',
        function () {
            return { name: ref(""), mail: ref(""), age: ref(20) };
        });

    mount('[data-demo="search"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">搜索框</div>' +
        '    <div class="sub">ui-search · 回车或点放大镜才抛 search</div>' +
        '    <ui-search z-model="keyword" placeholder="搜索订单号"></ui-search>' +
        '    <div class="readout">keyword = <b z-bind="keyword"></b></div>' +
        '    <ui-search value="已填内容" size="small"></ui-search>' +
        '    <div style="margin-top:10px"><ui-search value="禁用态" disabled="true"></ui-search></div>' +
        '  </div>' +
        '</div>',
        function () {
            return { keyword: ref("") };
        });

    mount('[data-demo="upload"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">上传</div>' +
        '    <div class="sub">ui-upload · 只列清单，发请求交给业务</div>' +
        '    <ui-upload multiple="true" maxcount="3">选择文件（最多 3 个）</ui-upload>' +
        '    <div class="t" style="margin-top:14px">禁用</div>' +
        '    <ui-upload disabled="true">不可选择</ui-upload>' +
        '  </div>' +
        '</div>',
        function () {
            return {};
        });

    mount('[data-demo="select"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">选择器</div>' +
        '    <div class="sub">ui-select · 先点开再选，点外部自动收起</div>' +
        '    <ui-select z-model="city" placeholder="选城市">' +
        '      <ui-option value="nj">南京</ui-option>' +
        '      <ui-option value="sh">上海</ui-option>' +
        '      <ui-option value="sz">深圳</ui-option>' +
        '      <ui-option value="bj" disabled="true">北京（不可选）</ui-option>' +
        '    </ui-select>' +
        '    <div class="readout">city = <b z-bind="city"></b></div>' +
        '    <div class="t" style="margin-top:14px">小尺寸</div>' +
        '    <ui-select value="sh" size="small">' +
        '      <ui-option value="nj">南京</ui-option>' +
        '      <ui-option value="sh">上海</ui-option>' +
        '    </ui-select>' +
        '    <div style="margin-top:10px"><ui-select placeholder="禁用态" disabled="true"><ui-option value="a">A</ui-option></ui-select></div>' +
        '  </div>' +
        '</div>',
        function () {
            return { city: ref("nj") };
        });

    /* ----------------------------------------------------------------- toast */

    mount('[data-demo="toast"]', [
        {
            name: "div",
            attr: { class: "demo-phone" },
            children: [
                { name: "div", attr: { class: "bar" }, children: [{ name: "span", attr: {}, children: ["9:41"] }, { name: "span", attr: {}, children: ["•••"] }] },
                {
                    name: "div",
                    attr: { class: "pad" },
                    children: [
                        { name: "div", attr: { class: "title" }, children: ["轻提示"] },
                        { name: "div", attr: { class: "sub" }, children: ["toast() · 顶部弹出，2.4 秒自动消失"] },
                        {
                            name: "div",
                            attr: { class: "row", "z-on:click": function () { ZipaperUI.toast("已保存到草稿") } },
                            children: [{ name: "div", attr: { class: "t" }, children: ["默认 info · toast(\"已保存到草稿\")"] }]
                        },
                        {
                            name: "div",
                            attr: { class: "row", "z-on:click": function () { ZipaperUI.toast("发布成功", { type: "success", title: "完成" }) } },
                            children: [{ name: "div", attr: { class: "t" }, children: ["成功态 · 带小标题"] }]
                        },
                        {
                            name: "div",
                            attr: { class: "row", "z-on:click": function () { ZipaperUI.toast("库存不足，仅剩 2 件", { type: "warning" }) } },
                            children: [{ name: "div", attr: { class: "t" }, children: ["警告态"] }]
                        },
                        {
                            name: "div",
                            attr: {
                                class: "row",
                                "z-on:click": function () {
                                    var handle = ZipaperUI.toast("正在上传…", { duration: 0, type: "error" })
                                    setTimeout(function () { handle.close() }, 1200)
                                }
                            },
                            children: [{ name: "div", attr: { class: "t" }, children: ["不自动关 · 1.2 秒后手动 close()"] }]
                        }
                    ]
                }
            ]
        }
    ], function () { return {} });

    /* ----------------------------------------------------------------- modal */

    mount('[data-demo="modal"]', [
        {
            name: "div",
            attr: { class: "demo-phone" },
            children: [
                { name: "div", attr: { class: "bar" }, children: [{ name: "span", attr: {}, children: ["9:41"] }, { name: "span", attr: {}, children: ["•••"] }] },
                {
                    name: "div",
                    attr: { class: "pad" },
                    children: [
                        { name: "div", attr: { class: "title" }, children: ["确认弹窗"] },
                        { name: "div", attr: { class: "sub" }, children: ["ui-modal · z-show 控显隐，点遮罩空白处关闭"] },
                        {
                            name: "button",
                            attr: { class: "ui-button ui-button-primary ui-button-medium", "z-on:click": function () { this.open = true } },
                            children: ["删除这条记录"]
                        },
                        { name: "div", attr: { class: "readout" }, children: ["open = ", { name: "b", attr: { "z-bind": "open ? 'true' : 'false'" }, children: [] }] }
                    ]
                }
            ]
        },
        {
            name: "ui-modal",
            attr: {
                "z-show": "open",
                title: "确认删除",
                width: 380,
                "z-on:close": function () { this.open = false },
                "z-on:ok": function () {
                    this.open = false
                    ZipaperUI.toast("已删除", { type: "success" })
                }
            },
            children: ["删除后不可恢复，确定继续吗？这条记录还会从所有同步设备上移除。"]
        }
    ], function () { return { open: ref(false) } });

    /* ---------------------------------------------------------------- drawer */

    mount('[data-demo="drawer"]', [
        {
            name: "div",
            attr: { class: "demo-phone" },
            children: [
                { name: "div", attr: { class: "bar" }, children: [{ name: "span", attr: {}, children: ["9:41"] }, { name: "span", attr: {}, children: ["•••"] }] },
                {
                    name: "div",
                    attr: { class: "pad" },
                    children: [
                        { name: "div", attr: { class: "title" }, children: ["抽屉"] },
                        { name: "div", attr: { class: "sub" }, children: ["ui-drawer · 从侧边滑入，footer 可选"] },
                        {
                            name: "div",
                            attr: { class: "row", "z-on:click": function () { this.placement = "right"; this.open = true } },
                            children: [{ name: "div", attr: { class: "t" }, children: ["右侧抽屉 · 带底部按钮"] }]
                        },
                        {
                            name: "div",
                            attr: { class: "row", "z-on:click": function () { this.placement = "left"; this.open = true } },
                            children: [{ name: "div", attr: { class: "t" }, children: ["左侧抽屉 · 只有正文"] }]
                        }
                    ]
                }
            ]
        },
        {
            name: "ui-drawer",
            attr: {
                "z-show": "open",
                "z-bind:title": "placement === 'left' ? '目录' : '筛选'",
                "z-bind:placement": "placement",
                "z-bind:width": "placement === 'left' ? 280 : 320",
                "z-bind:footer": "placement === 'right' ? 'true' : ''",
                "z-on:close": function () { this.open = false },
                "z-on:ok": function () {
                    this.open = false
                    ZipaperUI.toast("筛选项已应用")
                }
            },
            children: ["这里是抽屉正文。可以放筛选条件、详情信息或一整个表单。"]
        }
    ], function () { return { open: ref(false), placement: ref("right") } });

    /* --------------------------------------------------------------- loading */

    mount('[data-demo="loading"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">加载中</div>' +
        '    <div class="sub">ui-loading · 三种尺寸，纯 CSS 转圈</div>' +
        '    <div style="display:flex;gap:22px;align-items:flex-end;padding:12px 0">' +
        '      <ui-loading size="small"></ui-loading>' +
        '      <ui-loading text="正在加载"></ui-loading>' +
        '      <ui-loading size="large" text="同步中"></ui-loading>' +
        '    </div>' +
        '    <div class="t" style="margin-top:6px">遮罩形态</div>' +
        '    <div style="position:relative;min-height:96px;border:1px solid #e5e5ea;border-radius:8px;overflow:hidden">' +
        '      <div style="padding:12px;color:#8e8e93">列表内容（父级 position: relative）</div>' +
        '      <ui-loading mask="true" text="更新中"></ui-loading>' +
        '    </div>' +
        '  </div>' +
        '</div>',
        function () { return {}; });

    /* -------------------------------------------------------------- progress */

    mount('[data-demo="progress"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">进度</div>' +
        '    <div class="sub">ui-progress · 宽度直接写进 style，过渡交给 CSS</div>' +
        '    <div style="display:flex;flex-direction:column;gap:14px;margin-top:10px">' +
        '      <ui-progress percent="30" showtext="true"></ui-progress>' +
        '      <ui-progress percent="72" showtext="true" height="10"></ui-progress>' +
        '      <ui-progress percent="100" status="success" showtext="true"></ui-progress>' +
        '      <ui-progress percent="45" status="error" showtext="true"></ui-progress>' +
        '      <div><div class="t" style="margin-bottom:6px">不确定进度</div><ui-progress indeterminate="true"></ui-progress></div>' +
        '    </div>' +
        '  </div>' +
        '</div>',
        function () { return {}; });

    /* -------------------------------------------------------------- skeleton */

    mount('[data-demo="skeleton"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">骨架屏</div>' +
        '    <div class="sub">ui-skeleton · 行宽错开，行数最多 5</div>' +
        '    <div style="margin-top:10px"><ui-skeleton rows="2" avatar="true"></ui-skeleton></div>' +
        '    <div style="margin-top:16px"><ui-skeleton rows="4"></ui-skeleton></div>' +
        '    <div style="margin-top:16px"><ui-skeleton rows="2" z-bind:animated="off"></ui-skeleton></div>' +
        '  </div>' +
        '</div>',
        function () { return { off: ref(false) }; });

    /* ----------------------------------------------------------------- empty */

    mount('[data-demo="empty"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">空状态</div>' +
        '    <div class="sub">ui-empty · 插图纯 CSS，插槽放操作</div>' +
        '    <ui-empty description="还没有订单"></ui-empty>' +
        '    <ui-empty description="搜索无结果">' +
        '      <button class="ui-button ui-button-primary ui-button-medium">清空筛选</button>' +
        '    </ui-empty>' +
        '  </div>' +
        '</div>',
        function () { return {}; });

    /* --------------------------------------------------------------- tooltip */

    mount('[data-demo="tooltip"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">文字提示</div>' +
        '    <div class="sub">ui-tooltip · 气泡在 body 上，坐标算出来</div>' +
        '    <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:8px">' +
        '      <ui-tooltip content="默认向上：按住 Shift 可多选"><button class="ui-button ui-button-default ui-button-medium">向上</button></ui-tooltip>' +
        '      <ui-tooltip content="向下显示的气泡" placement="bottom"><button class="ui-button ui-button-default ui-button-medium">向下</button></ui-tooltip>' +
        '      <ui-tooltip content="右侧的气泡" placement="right"><button class="ui-button ui-button-default ui-button-medium">向右</button></ui-tooltip>' +
        '      <ui-tooltip content="左侧的气泡" placement="left"><button class="ui-button ui-button-default ui-button-medium">向左</button></ui-tooltip>' +
        '    </div>' +
        '    <div class="t" style="margin-top:14px">点击触发</div>' +
        '    <ui-tooltip content="点外部会自动收起" trigger="click" placement="bottom">' +
        '      <button class="ui-button ui-button-ghost ui-button-medium">点我看提示</button>' +
        '    </ui-tooltip>' +
        '    <div class="t" style="margin-top:14px">禁用</div>' +
        '    <ui-tooltip content="看不到我" disabled="true">' +
        '      <button class="ui-button ui-button-default ui-button-medium">禁用态</button>' +
        '    </ui-tooltip>' +
        '  </div>' +
        '</div>',
        function () { return {}; });

    /* ------------------------------------------------------------------ card */

    mount('[data-demo="card"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">数据卡片</div>' +
        '    <div class="sub">ui-card · 头部三块都来自 props</div>' +
        '    <ui-card title="本月营收" subtitle="11 月 · 已结算" extra="查看报表" hoverable="true" style="margin-top:10px">' +
        '      <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px">' +
        '        <ui-statistic title="总收入" value="128940.5" prefix="¥" precision="2"></ui-statistic>' +
        '        <ui-tag color="success">+18.2%</ui-tag>' +
        '      </div>' +
        '      <div style="margin-top:12px;height:1px;background:#f2f2f7"></div>' +
        '      <div style="display:flex;gap:20px;margin-top:12px">' +
        '        <ui-statistic title="订单" value="842"></ui-statistic>' +
        '        <ui-statistic title="客单价" value="153.1" prefix="¥" precision="1"></ui-statistic>' +
        '      </div>' +
        '    </ui-card>' +
        '    <ui-card style="margin-top:12px">' +
        '      <div style="font-size:13px;color:#8e8e93;line-height:1.6">没有 title / subtitle / extra 时不渲染头部，只有正文。</div>' +
        '    </ui-card>' +
        '    <ui-card title="无边框" bordered="false" style="margin-top:12px">' +
        '      <div style="font-size:13px;color:#8e8e93;line-height:1.6">bordered=false 只剩背景与圆角。</div>' +
        '    </ui-card>' +
        '  </div>' +
        '</div>',
        function () { return {}; });

    /* ---------------------------------------------------------------- avatar */

    mount('[data-demo="avatar"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">头像</div>' +
        '    <div class="sub">ui-avatar · 有图用图，没图取首字</div>' +
        '    <div style="display:flex;align-items:center;gap:12px;margin-top:12px">' +
        '      <ui-avatar z-bind:src="photo" text="Zipaper"></ui-avatar>' +
        '      <div><div class="t">Zipaper</div><div class="h">src 有值 → 只显示图片</div></div>' +
        '    </div>' +
        '    <div class="t" style="margin-top:16px">三档尺寸</div>' +
        '    <div style="display:flex;align-items:center;gap:12px;margin-top:8px">' +
        '      <ui-avatar size="small" text="小"></ui-avatar>' +
        '      <ui-avatar text="中"></ui-avatar>' +
        '      <ui-avatar size="large" text="大"></ui-avatar>' +
        '      <ui-avatar size="large" shape="square" text="方"></ui-avatar>' +
        '    </div>' +
        '    <div class="t" style="margin-top:16px">没有图片时的首字</div>' +
        '    <div style="display:flex;align-items:center;gap:12px;margin-top:8px">' +
        '      <ui-avatar text="张三"></ui-avatar>' +
        '      <ui-avatar text="zipaper"></ui-avatar>' +
        '      <ui-avatar text="李" size="small"></ui-avatar>' +
        '      <ui-avatar text=""></ui-avatar>' +
        '    </div>' +
        '  </div>' +
        '</div>',
        function () {
            // 内联 SVG 图片，避免 demo 依赖外网
            var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80">' +
                '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
                '<stop offset="0" stop-color="#5b8cff"/><stop offset="1" stop-color="#a06bff"/>' +
                '</linearGradient></defs>' +
                '<rect width="80" height="80" fill="url(#g)"/>' +
                '<text x="40" y="51" font-size="30" fill="#ffffff" text-anchor="middle" font-family="Helvetica, Arial">Z</text>' +
                '</svg>';

            return {
                photo: ref('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg))
            };
        });

    /* -------------------------------------------------------------- statistic */

    mount('[data-demo="statistic"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">数值</div>' +
        '    <div class="sub">ui-statistic · 千分位 + 固定小数位</div>' +
        '    <div style="display:flex;flex-wrap:wrap;gap:22px 28px;margin-top:14px">' +
        '      <ui-statistic title="总销售额" value="12345.678" prefix="¥" precision="2"></ui-statistic>' +
        '      <ui-statistic title="订单量" value="12345" suffix="次"></ui-statistic>' +
        '      <ui-statistic title="转化率" value="12.4" suffix="%" precision="1"></ui-statistic>' +
        '      <ui-statistic title="编号" value="20261121" separator="false"></ui-statistic>' +
        '    </div>' +
        '    <div class="t" style="margin-top:18px">跟随数据</div>' +
        '    <div style="margin-top:8px">' +
        '      <ui-statistic title="在线人数" z-bind:value="online" suffix="人"></ui-statistic>' +
        '      <button class="ui-button ui-button-primary ui-button-medium" style="margin-top:10px" z-on:click="add">加 1</button>' +
        '    </div>' +
        '    <div class="readout">online = <b z-bind="online"></b></div>' +
        '  </div>' +
        '</div>',
        function () {
            return {
                online: ref(1024),
                add: function () {
                    this.online = this.online + 1;
                }
            };
        });

    /* ------------------------------------------------------------------ list */

    mount('[data-demo="list"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">列表</div>' +
        '    <div class="sub">ui-list + ui-list-item · 行文字走 props</div>' +
        '    <ui-list style="margin-top:12px">' +
        '      <ui-list-item title="账号与安全" description="手机号、密码、登录设备" arrow="true" clickable="true" z-on:click="pick"></ui-list-item>' +
        '      <ui-list-item title="通知设置" description="推送、免打扰时段" arrow="true" clickable="true" z-on:click="pick"></ui-list-item>' +
        '      <ui-list-item title="清除缓存" description="占用 128.4 MB" arrow="true" clickable="true" disabled="true"></ui-list-item>' +
        '      <ui-list-item title="关于 ZipaperUI" description="v0.2.0 · MIT" arrow="true" clickable="true" divided="false" z-on:click="pick"></ui-list-item>' +
        '    </ui-list>' +
        '    <div class="readout">最后点击：<b z-bind="last"></b> ／ 次数 <b z-bind="count"></b></div>' +
        '  </div>' +
        '</div>',
        function () {
            return {
                last: ref("—"),
                count: ref(0),
                pick: function (event) {
                    this.last = event.data.title;
                    this.count = this.count + 1;
                }
            };
        });


    /* ------------------------------------------------------------ collapse */

    mount('[data-demo="collapse"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">折叠面板</div>' +
        '    <div class="sub">ui-collapse · 手风琴模式，同时只开一项</div>' +
        '    <ui-collapse accordion="true" style="margin-top:12px">' +
        '      <ui-collapse-item title="订单说明" open="true">' +
        '        下单后 24 小时内发货，节假日顺延。订单详情页可查看物流轨迹。' +
        '      </ui-collapse-item>' +
        '      <ui-collapse-item title="退款政策">' +
        '        签收 7 天内支持无理由退款，定制类商品除外；退款 1~3 个工作日到账。' +
        '      </ui-collapse-item>' +
        '      <ui-collapse-item title="发票与售后">' +
        '        支持电子普票与专票，开票信息在「我的 - 发票」里维护。' +
        '      </ui-collapse-item>' +
        '      <ui-collapse-item title="不可选项" disabled="true">' +
        '        这一项被禁用了，点头部没有反应。' +
        '      </ui-collapse-item>' +
        '    </ui-collapse>' +
        '  </div>' +
        '</div>',
        function () { return {}; });

    /* ---------------------------------------------------------- breadcrumb */

    mount('[data-demo="breadcrumb"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">面包屑</div>' +
        '    <div class="sub">ui-breadcrumb · 分隔符走 CSS 变量</div>' +
        '    <div style="margin-top:14px">' +
        '      <ui-breadcrumb>' +
        '        <ui-breadcrumb-item href="#home"><span>首页</span></ui-breadcrumb-item>' +
        '        <ui-breadcrumb-item href="#components"><span>组件</span></ui-breadcrumb-item>' +
        '        <ui-breadcrumb-item><span>数据展示</span></ui-breadcrumb-item>' +
        '        <ui-breadcrumb-item><span>Collapse</span></ui-breadcrumb-item>' +
        '      </ui-breadcrumb>' +
        '    </div>' +
        '    <div class="t" style="margin-top:18px">换分隔符</div>' +
        '    <div style="margin-top:8px">' +
        '      <ui-breadcrumb separator="›">' +
        '        <ui-breadcrumb-item href="#a"><span>工作台</span></ui-breadcrumb-item>' +
        '        <ui-breadcrumb-item><span>概览</span></ui-breadcrumb-item>' +
        '      </ui-breadcrumb>' +
        '    </div>' +
        '    <div style="margin-top:8px">' +
        '      <ui-breadcrumb separator="|">' +
        '        <ui-breadcrumb-item><span>订单</span></ui-breadcrumb-item>' +
        '        <ui-breadcrumb-item><span>详情</span></ui-breadcrumb-item>' +
        '      </ui-breadcrumb>' +
        '    </div>' +
        '  </div>' +
        '</div>',
        function () { return {}; });

    /* ---------------------------------------------------------- pagination */

    mount('[data-demo="pagination"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">分页</div>' +
        '    <div class="sub">ui-pagination · 5 个页码槽位 + 省略号</div>' +
        '    <div style="margin-top:14px">' +
        '      <ui-pagination total="128" pagesize="10" showtotal="true" z-model="page"></ui-pagination>' +
        '    </div>' +
        '    <div class="t" style="margin-top:18px">页数少时不出现省略号</div>' +
        '    <div style="margin-top:8px">' +
        '      <ui-pagination total="45" pagesize="10" z-model="small"></ui-pagination>' +
        '    </div>' +
        '    <div class="readout">page = <b z-bind="page"></b> ／ 小分页 = <b z-bind="small"></b></div>' +
        '  </div>' +
        '</div>',
        function () {
            return {
                page: ref(3),
                small: ref(1)
            };
        });

    /* --------------------------------------------------------------- steps */

    mount('[data-demo="steps"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">步骤条</div>' +
        '    <div class="sub">ui-steps · current 从 0 开始</div>' +
        '    <div style="margin-top:18px">' +
        '      <ui-steps z-bind:current="step">' +
        '        <ui-step title="填写信息" description="基础资料"></ui-step>' +
        '        <ui-step title="实名认证" description="证件与人脸"></ui-step>' +
        '        <ui-step title="提交审核" description="1 个工作日"></ui-step>' +
        '        <ui-step title="完成"></ui-step>' +
        '      </ui-steps>' +
        '    </div>' +
        '    <div style="display:flex;gap:8px;margin-top:18px">' +
        '      <button class="ui-button ui-button-default ui-button-medium" z-on:click="prev">上一步</button>' +
        '      <button class="ui-button ui-button-primary ui-button-medium" z-on:click="next">下一步</button>' +
        '    </div>' +
        '    <div class="readout">current = <b z-bind="step"></b></div>' +
        '    <div class="t" style="margin-top:18px">竖排 + 单项失败</div>' +
        '    <div style="margin-top:8px">' +
        '      <ui-steps current="1" direction="vertical">' +
        '        <ui-step title="提交申请" description="已通过"></ui-step>' +
        '        <ui-step title="银行打款" description="卡号校验失败" status="error"></ui-step>' +
        '        <ui-step title="到账"></ui-step>' +
        '      </ui-steps>' +
        '    </div>' +
        '  </div>' +
        '</div>',
        function () {
            return {
                step: ref(1),
                prev: function () {
                    if (this.step > 0) this.step = this.step - 1;
                },
                next: function () {
                    if (this.step < 3) this.step = this.step + 1;
                }
            };
        });

    /* ---------------------------------------------------------------- tabs */

    mount('[data-demo="tabs"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">标签页</div>' +
        '    <div class="sub">ui-tabs · z-model 绑定下标</div>' +
        '    <div style="margin-top:14px">' +
        '      <ui-tabs z-model="tab" z-on:change="onTab">' +
        '        <ui-tab title="概览">' +
        '          <div class="t">本月经营</div>' +
        '          <div class="h" style="margin-top:4px">营收 128,940.50，环比 +18.2%；订单 842 单，客单价 153.1。</div>' +
        '        </ui-tab>' +
        '        <ui-tab title="配置">' +
        '          <div class="t">通知策略</div>' +
        '          <div class="h" style="margin-top:4px">只在失败重试与对账差异时推送，其余进每日摘要。</div>' +
        '        </ui-tab>' +
        '        <ui-tab title="日志">' +
        '          <div class="t">最近 3 条</div>' +
        '          <div class="h" style="margin-top:4px">09:12 对账完成 · 08:40 重试成功 · 08:02 拉取超时</div>' +
        '        </ui-tab>' +
        '        <ui-tab title="已归档" disabled="true">' +
        '          <div class="h">禁用页不会响应点击。</div>' +
        '        </ui-tab>' +
        '      </ui-tabs>' +
        '    </div>' +
        '    <div class="readout">tab = <b z-bind="tab"></b> ／ 最近一次 change = <b z-bind="last"></b></div>' +
        '    <div class="t" style="margin-top:16px">满宽导航（stretch）</div>' +
        '    <div style="margin-top:8px">' +
        '      <ui-tabs stretch="true" z-bind:value="tab2">' +
        '        <ui-tab title="日"><div class="h">今日 1,204 次访问。</div></ui-tab>' +
        '        <ui-tab title="周"><div class="h">本周 8,930 次访问。</div></ui-tab>' +
        '        <ui-tab title="月"><div class="h">本月 36,712 次访问。</div></ui-tab>' +
        '      </ui-tabs>' +
        '    </div>' +
        '  </div>' +
        '</div>',
        function () {
            return {
                tab: ref(0),
                tab2: ref(1),
                last: ref("—"),
                onTab: function (e) {
                    this.last = e.data;
                }
            };
        });

    /* --------------------------------------------------------------- table */

    mount('[data-demo="table"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">本月账单</div>' +
        '    <div class="sub">ui-table · 结构由子标签决定，列宽自动对齐</div>' +
        '    <div style="margin-top:14px;border:1px solid #e5e5ea;border-radius:10px;overflow:hidden">' +
        '      <ui-table stripe="true" compact="true">' +
        '        <ui-table-head>' +
        '          <ui-table-th>项目</ui-table-th>' +
        '          <ui-table-th align="right">金额</ui-table-th>' +
        '        </ui-table-head>' +
        '        <ui-table-row>' +
        '          <ui-table-td>服务器</ui-table-td>' +
        '          <ui-table-td align="right">¥ 128.00</ui-table-td>' +
        '        </ui-table-row>' +
        '        <ui-table-row>' +
        '          <ui-table-td>对象存储</ui-table-td>' +
        '          <ui-table-td align="right">¥ 46.50</ui-table-td>' +
        '        </ui-table-row>' +
        '        <ui-table-row>' +
        '          <ui-table-td>CDN 流量</ui-table-td>' +
        '          <ui-table-td align="right">¥ 88.20</ui-table-td>' +
        '        </ui-table-row>' +
        '        <ui-table-row>' +
        '          <ui-table-td>监控</ui-table-td>' +
        '          <ui-table-td align="right">¥ 0.00</ui-table-td>' +
        '        </ui-table-row>' +
        '      </ui-table>' +
        '    </div>' +
        '    <div class="t" style="margin-top:16px">带边框 + 斑马纹</div>' +
        '    <div style="margin-top:8px">' +
        '      <ui-table stripe="true" border="true">' +
        '        <ui-table-head>' +
        '          <ui-table-th sortable="true" z-on:sort="onSort">环境</ui-table-th>' +
        '          <ui-table-th>状态</ui-table-th>' +
        '          <ui-table-th align="right" sortable="true" z-on:sort="onSort">延迟</ui-table-th>' +
        '        </ui-table-head>' +
        '        <ui-table-row>' +
        '          <ui-table-td>生产</ui-table-td>' +
        '          <ui-table-td>正常</ui-table-td>' +
        '          <ui-table-td align="right">32 ms</ui-table-td>' +
        '        </ui-table-row>' +
        '        <ui-table-row>' +
        '          <ui-table-td>预发</ui-table-td>' +
        '          <ui-table-td>正常</ui-table-td>' +
        '          <ui-table-td align="right">28 ms</ui-table-td>' +
        '        </ui-table-row>' +
        '        <ui-table-row>' +
        '          <ui-table-td>灰度</ui-table-td>' +
        '          <ui-table-td>波动</ui-table-td>' +
        '          <ui-table-td align="right">96 ms</ui-table-td>' +
        '        </ui-table-row>' +
        '      </ui-table>' +
        '    </div>' +
        '    <div class="readout">排序 = <b z-bind="sortText"></b></div>' +
        '  </div>' +
        '</div>',
        function () {
            return {
                sortText: ref("未排序"),
                onSort: function (e) {
                    var data = e.data || {};
                    this.sortText = data.title + " / " + (data.order || "取消");
                }
            };
        });

    /* ------------------------------------------------------------ timeline */

    mount('[data-demo="timeline"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">提现进度</div>' +
        '    <div class="sub">ui-timeline · 最后一项自动去掉竖线</div>' +
        '    <div style="margin-top:16px">' +
        '      <ui-timeline>' +
        '        <ui-timeline-item title="提交申请" time="08:02" color="green">材料齐全，进入审核</ui-timeline-item>' +
        '        <ui-timeline-item title="银行审核" time="09:12" color="blue">卡号校验通过</ui-timeline-item>' +
        '        <ui-timeline-item title="打款中" time="10:30" color="blue">预计 2 小时内到账</ui-timeline-item>' +
        '        <ui-timeline-item title="到账" time="—" color="gray">等待银行回执</ui-timeline-item>' +
        '      </ui-timeline>' +
        '    </div>' +
        '    <div class="t" style="margin-top:18px">紧凑 / 失败节点</div>' +
        '    <div style="margin-top:10px">' +
        '      <ui-timeline compact="true">' +
        '        <ui-timeline-item title="发起重试" time="09:20" color="gray">第 3 次重试</ui-timeline-item>' +
        '        <ui-timeline-item title="重试失败" time="09:21" color="red">网关超时，已转人工</ui-timeline-item>' +
        '      </ui-timeline>' +
        '    </div>' +
        '  </div>' +
        '</div>');

    /* ------------------------------------------------------------ dropdown */

    mount('[data-demo="dropdown"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">下拉菜单</div>' +
        '    <div class="sub">ui-dropdown · 点外部或 Esc 收起</div>' +
        '    <div style="display:flex;gap:10px;margin-top:16px">' +
        '      <ui-dropdown text="更多操作" z-model="open" z-on:change="onChange" z-on:select="onSelect">' +
        '        <ui-dropdown-item title="重命名">改一个更好记的名字</ui-dropdown-item>' +
        '        <ui-dropdown-item title="复制链接">生成只读分享地址</ui-dropdown-item>' +
        '        <ui-dropdown-item title="删除项目" disabled="true">需要管理员权限</ui-dropdown-item>' +
        '      </ui-dropdown>' +
        '      <ui-dropdown text="排序" z-bind:value="sortOpen">' +
        '        <ui-dropdown-item title="按名称"></ui-dropdown-item>' +
        '        <ui-dropdown-item title="按更新时间"></ui-dropdown-item>' +
        '      </ui-dropdown>' +
        '    </div>' +
        '    <div class="readout">open = <b z-bind="open ? \'true\' : \'false\'"></b> ／ 最近选项 = <b z-bind="picked"></b></div>' +
        '  </div>' +
        '</div>',
        function () {
            return {
                open: ref(false),
                sortOpen: ref(false),
                picked: ref("—"),
                onChange: function (e) {
                    this.open = e.data;
                },
                onSelect: function (e) {
                    this.picked = e.data.title;
                }
            };
        });

    mount('[data-demo="home"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">设置</div>' +
        '    <div class="sub">十个组件 · 同一份默认主题</div>' +
        '    <div class="row"><div class="t">推送通知</div><ui-switch z-model="push"></ui-switch></div>' +
        '    <ui-radio-group z-model="ship">' +
        '      <div class="row"><div class="t"><ui-radio value="standard">标准配送</ui-radio></div></div>' +
        '      <div class="row"><div class="t"><ui-radio value="express">加急配送</ui-radio></div></div>' +
        '    </ui-radio-group>' +
        '    <ui-check-group z-model="tags">' +
        '      <div class="row"><div class="t"><ui-check value="tech">科技</ui-check></div></div>' +
        '      <div class="row"><div class="t"><ui-check value="design">设计</ui-check></div></div>' +
        '    </ui-check-group>' +
        '  </div>' +
        '</div>',
        function () {
            return { push: ref(true), ship: ref("express"), tags: ref(["design"]) };
        });
})();
