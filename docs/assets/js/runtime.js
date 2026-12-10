/* Runtime loader — ZipaperUI 文档
 * 本地（file://、localhost、127.0.0.1）用项目自身的 dist 与 node_modules；
 * 线上走 CDN，失败依次降级到 jsdelivr、npmmirror。
 * 加 ?cdn=1 可强制走 CDN 自检。
 */
(function () {
    "use strict";

    var script = document.currentScript;
    var base = (script && script.getAttribute("data-base")) || "";
    var demo = (script && script.getAttribute("data-demo")) || "assets/js/demos.js";

    var isLocal =
        location.protocol === "file:" ||
        /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(location.hostname);
    var forceCdn = /[?&]cdn=1/.test(location.search);
    var preferLocal = isLocal && !forceCdn;

    /* [npm 包名, 版本, 包内路径, 本地相对路径]
       zipaper 是 peerDependency（>=0.6.0-alpha.0 <1.0.0），线上锁同一版本；
       zipaper-ui 写 latest，始终取 npm 上最后一个正式版本。 */
    var DEPS = [
        ["zipaper", "0.6.0-alpha.2", "dist/Zipaper.min.js", "../node_modules/zipaper/dist/Zipaper.min.js"],
        ["zipaper-ui", "latest", "dist/zipaper-ui.iife.js", "../dist/zipaper-ui.iife.js"]
    ];

    /* 组件库自带的默认主题，必须与 JS 同源版本 */
    var CSS = ["zipaper-ui", "latest", "dist/index.css", "../dist/index.css"];

    function cdnList(pkg, version, path) {
        return [
            "https://unpkg.com/" + pkg + "@" + version + "/" + path,
            "https://cdn.jsdelivr.net/npm/" + pkg + "@" + version + "/" + path,
            "https://registry.npmmirror.com/" + pkg + "/" + version + "/files/" + path
        ];
    }

    function inject(src, ok, fail) {
        var el = document.createElement("script");
        el.src = src;
        el.async = false;
        el.onload = ok;
        el.onerror = fail;
        document.head.appendChild(el);
    }

    function injectCss(href) {
        var link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        document.head.appendChild(link);
        return link;
    }

    (function loadCss() {
        var local = preferLocal ? [base + CSS[3]] : [];
        var list = local.concat(cdnList(CSS[0], CSS[1], CSS[2]));
        (function tryNext(i) {
            if (i >= list.length) return;
            var link = injectCss(list[i]);
            link.onerror = function () {
                document.head.removeChild(link);
                tryNext(i + 1);
            };
        })(0);
    })();

    var queue = DEPS.slice();

    function next() {
        if (!queue.length) {
            inject(base + demo, function () { }, function () {
                console.warn("[docs] demo bundle failed:", base + demo);
            });
            return;
        }

        var dep = queue.shift();
        var local = dep[3] ? [base + dep[3]] : [];
        var remote = cdnList(dep[0], dep[1], dep[2]);
        var list = preferLocal ? local.concat(remote) : remote;

        (function tryNext(i) {
            if (i >= list.length) {
                console.error("[docs] cannot load runtime:", dep[0]);
                return;
            }
            inject(list[i], next, function () {
                console.warn("[docs] retry runtime:", dep[0], list[i]);
                tryNext(i + 1);
            });
        })(0);
    }

    next();
})();
