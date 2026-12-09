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
            .component("ui-switch", ZipaperUI.UiSwitch)
            .component("ui-radio-group", ZipaperUI.UiRadioGroup)
            .component("ui-radio", ZipaperUI.UiRadio)
            .component("ui-check-group", ZipaperUI.UiCheckGroup)
            .component("ui-check", ZipaperUI.UiCheck)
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

    /* ------------------------------------------------------------------ home */

    mount('[data-demo="home"]',
        '<div class="demo-phone">' +
        '  <div class="bar"><span>9:41</span><span>•••</span></div>' +
        '  <div class="pad">' +
        '    <div class="title">设置</div>' +
        '    <div class="sub">三个组件 · 同一份默认主题</div>' +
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