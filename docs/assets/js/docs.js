/* 文档交互：安装命令复制、代码块复制 */
(function () {
    "use strict";

    function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text);
        }
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) { }
        document.body.removeChild(ta);
        return Promise.resolve();
    }

    document.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-copy]");
        if (!btn) return;

        var text = btn.getAttribute("data-copy");
        if (!text) {
            var scope = btn.closest(".install, .code");
            var codeEl = scope && scope.querySelector("code, pre");
            text = codeEl ? codeEl.innerText : "";
        }

        copyText(text).then(function () {
            var label = btn.textContent;
            btn.textContent = "已复制";
            setTimeout(function () { btn.textContent = label; }, 1200);
        });
    });

    /* 键盘可达：给 demo 里可点击的选项补 tabindex */
    document.addEventListener("keydown", function (event) {
        if (event.key !== "Enter" && event.key !== " ") return;
        var el = event.target;
        if (!el || !el.classList) return;
        if (el.classList.contains("ui-switch") || el.classList.contains("ui-radio") || el.classList.contains("ui-check")) {
            event.preventDefault();
            el.click();
        }
    });
})();

/* ------------------------------------------------------------
   汉堡抽屉
   ------------------------------------------------------------ */
(function () {
    var root = document.documentElement;
    var slot = document.querySelector(".topbar-right, .header-right, .gh");
    var shell = document.querySelector(".topbar, .site-header");

    if (shell && !document.querySelector(".burger")) {
        var bg = document.createElement("button");
        bg.type = "button";
        bg.className = "burger";
        bg.setAttribute("aria-label", "打开目录菜单");
        bg.setAttribute("aria-expanded", "false");
        bg.innerHTML = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 5h14M3 10h14M3 15h14"/></svg>';
        var inner = shell.querySelector(".topbar-inner, .header-inner") || shell;
        inner.appendChild(bg);
    }

    /* 把 stage 内游离的页面头（hero / pagehead）移进 main 顶部，
       让「目录树 + 内容」的两列结构保持对齐 */
    var stageEl = document.querySelector(".doc-stage");
    if (stageEl) {
        var mainEl = stageEl.querySelector("main");
        Array.prototype.slice.call(stageEl.children).forEach(function (el) {
            if (el === mainEl || el.querySelector("main")) return;
            if (el.tagName === "ASIDE" || el.classList.contains("side") ||
                el.classList.contains("sidebar") || el.classList.contains("tree")) return;
            if (mainEl) mainEl.insertBefore(el, mainEl.firstChild);
        });
    }

    var scrim = document.createElement("div");
    scrim.className = "drawer-scrim";
    scrim.hidden = true;
    document.body.appendChild(scrim);

    function closeDrawer() {
        document.body.classList.remove("drawer-open");
        scrim.hidden = true;
        var b = document.querySelector(".burger");
        if (b) b.setAttribute("aria-expanded", "false");
    }

    function openDrawer() {
        document.body.classList.add("drawer-open");
        scrim.hidden = false;
        var b = document.querySelector(".burger");
        if (b) b.setAttribute("aria-expanded", "true");
    }

    document.addEventListener("click", function (e) {
        if (e.target.closest && e.target.closest(".burger")) {
            document.body.classList.contains("drawer-open") ? closeDrawer() : openDrawer();
        }
        if (e.target === scrim) closeDrawer();
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeDrawer();
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 1080) closeDrawer();
    });
})();

/* 首页标记：用于 PC 单栏大气版与移动端抽屉的差异化布局 */
(function () {
    var path = location.pathname;
    if (/\/docs\/(index\.html)?$/.test(path)) {
        document.body.classList.add("home");
    }
}());

/* ------------------------------------------------------------
   侧栏（组件列表）：独立滚动 + 选中项始终可见
   - 组件多到一屏放不下，跳转后列表会从头开始，需要人肉找当前页
   - 先沿用上一页的列表位置，再看当前项是否在可视区，不在就滚到中间
   - 页面内的滚动位置记到 sessionStorage，同一标签里连续翻页不会来回跳
   ------------------------------------------------------------ */
(function () {
    var nav = document.querySelector(".side-nav");
    if (!nav) return;

    var KEY = "zp-side-scroll";
    var activeLink = nav.querySelector("a.on") || nav.querySelector("a.active");

    function readSaved() {
        try { return sessionStorage.getItem(KEY); } catch (e) { return null; }
    }
    function save() {
        try { sessionStorage.setItem(KEY, String(Math.round(nav.scrollTop))); } catch (e) { }
    }

    function centerActive() {
        /* 侧栏没渲染（移动端抽屉收起）时高度为 0，等打开再说 */
        if (!activeLink || nav.clientHeight < 60) return;

        var box = nav.getBoundingClientRect();
        var link = activeLink.getBoundingClientRect();
        /* 当前项落在可视区上 62% 里就保持原位置；出了这个区间（含完全不可见）才挪 */
        var lowLine = box.top + nav.clientHeight * 0.62;
        if (link.top >= box.top - 1 && link.bottom <= lowLine) return;

        var target = nav.scrollTop + (link.top - box.top) - nav.clientHeight / 3;
        nav.scrollTop = Math.max(0, target);
    }

    /* 1. 还原上一页的位置（刷新、来回翻页都保持稳定） */
    var saved = readSaved();
    if (saved !== null && !isNaN(parseInt(saved, 10))) {
        nav.scrollTop = parseInt(saved, 10);
    }

    /* 2. 兜底：还原后若当前项仍不可见（首次进入 / 换了分类），把它滚进视线 */
    centerActive();

    /* 3. 字体、图片、CTA 卡加载会改变高度，布局稳定后补一次 */
    window.addEventListener("load", centerActive);
    window.addEventListener("pageshow", centerActive);

    /* 4. 用户自己滚过的位置要记住 */
    nav.addEventListener("scroll", save, { passive: true });

    /* 5. 点链接离开前再存一次，避免最后一刻的滚动没记上 */
    document.addEventListener("click", function (e) {
        var a = e.target.closest && e.target.closest(".side-nav a");
        if (a) save();
    }, true);
}());

/* ------------------------------------------------------------
   代码块语法着色：@oipage/shader
   - shader() 只处理带 tag="语言" 的 <pre>，语言从代码块头部的文件名推断
   - 站点代码块是深底，库自带的浅底默认色直接套会看不清，
     这里按 token 语义键给一套深底可读的配色（各语言键名不同，覆盖全集即可）
   ------------------------------------------------------------ */
(function () {
    var Shader = window.Shader;
    if (!Shader || !Shader.shader) return;

    var COLORS = {
        text: "#cfdaee",        /* 普通代码 */
        annotation: "#6b809f",  /* 注释 */
        insign: "#8ba0bd",      /* 标点 */
        key: "#8fb6ff",         /* 关键字 */
        string: "#7fe0b0",      /* 字符串 */
        funName: "#ffd479",     /* 函数名 */
        execName: "#ffd479",    /* 可执行名 */
        node: "#7fb2ff",        /* HTML 标签名 */
        attrKey: "#9ad4ff",     /* 属性名 */
        attrValue: "#7fe0b0",   /* 属性值 */
        selector: "#ffd479",    /* CSS 选择器 */
        number: "#d7a6ff",
        keyword: "#8fb6ff",
        command: "#8fb6ff",
        option: "#ffd479",
        argument: "#7fe0b0",
        variable: "#ff9bb3"
    };

    /* 非文件名形式的标签 */
    var BY_NAME = { dom: "html", template: "html", terminal: "shell" };
    /* 按扩展名推断 */
    var BY_EXT = {
        html: "html", htm: "html", xhtml: "html", xml: "html", svg: "html", vue: "html",
        css: "css", scss: "css", sass: "css", less: "css",
        js: "javascript", mjs: "javascript", cjs: "javascript", jsx: "javascript",
        ts: "javascript", tsx: "javascript",
        json: "json", sql: "sql", py: "python", java: "java", go: "go",
        kt: "kotlin", kotlin: "kotlin", sh: "shell", bash: "shell", zsh: "shell"
    };

    function langOf(label) {
        var name = String(label || "").trim().toLowerCase();
        if (!name) return "";
        if (BY_NAME[name]) return BY_NAME[name];
        var base = name.split("/").pop().split("\\").pop();
        var dot = base.lastIndexOf(".");
        if (dot < 0) return "";
        var lang = BY_EXT[base.slice(dot + 1)];
        return (lang && Shader.getHandler(lang)) ? lang : "";
    }

    /* 把深底配色写进各语言 handler 的默认色，
       这样 html 里嵌套的 <style>/<script> 子着色也会跟着变（子着色只认自己的默认色） */
    var langs = Shader.langs || [];
    for (var j = 0; j < langs.length; j++) {
        var handler = Shader.getHandler(langs[j]);
        if (!handler || !handler.defaultColors) continue;
        var merged = {};
        for (var own in handler.defaultColors) merged[own] = handler.defaultColors[own];
        for (var key in COLORS) merged[key] = COLORS[key];
        handler.defaultColors = merged;
    }

    var pres = document.querySelectorAll(".code-body pre");
    for (var i = 0; i < pres.length; i++) {
        var pre = pres[i];
        var codeBlock = pre.closest ? pre.closest(".code") : null;
        var fileEl = codeBlock && codeBlock.querySelector(".code-head .file");
        var lang = langOf(fileEl ? fileEl.textContent : "");
        if (!lang) continue;

        /* 源码归一成纯文本（顺带清掉可能残留的内联标记），再交给 shader 着色 */
        var source = pre.textContent;
        pre.textContent = source;
        pre.setAttribute("tag", lang);
    }

    try {
        Shader.shader(document.body, { colors: COLORS });
    } catch (e) {
        /* 着色失败不影响阅读：代码保持原始文本 */
        if (window.console && console.warn) console.warn("[docs] 代码着色失败", e);
    }
}());
