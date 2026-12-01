/*!
 * 文明与地图 · Android 壳的原生桥（打包时插到页面最前面）
 * 网页本身的代码一行没改，这里只补四件事：
 *   1. 网页里「下载」出来的文件，交给原生存进手机的「下载/文明与地图」
 *   2. 要新开窗口的链接：站内的留在自己这儿，站外的交给系统浏览器
 *   3. 返回键：先关弹层、再退一层面板、最后才退出
 *   4. 打包版里没有网站那个加载画面脚本，补一个最小实现，免得开屏一直挂着
 */
(function () {
  'use strict';
  var A = window.Android;
  var isApp = !!(A && A.saveFile);
  window.__civNative = isApp;

  // ---------------------------------------------------------------- 加载画面
  if (!window.__ld) {
    var kill = function () {
      var e = document.getElementById('ld');
      if (!e) return;
      e.className = 'out';
      setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 260);
    };
    window.__ld = { done: kill, fail: kill, app: null };
    // 兜底：8 秒还没人叫，自己收掉
    setTimeout(kill, 8000);
  }

  // ---------------------------------------------------------------- 把文件交给原生
  var blobs = new Map();

  var rawCreate = URL.createObjectURL;
  if (rawCreate) {
    URL.createObjectURL = function (o) {
      var u = rawCreate.call(URL, o);
      try { if (o instanceof Blob) blobs.set(u, o); } catch (e) {}
      return u;
    };
  }

  function toBase64(blob, cb) {
    var r = new FileReader();
    r.onload = function () {
      var s = String(r.result || '');
      var i = s.indexOf(',');
      cb(i >= 0 ? s.slice(i + 1) : s);
    };
    r.onerror = function () { cb(null); };
    r.readAsDataURL(blob);
  }

  /** 交给原生存盘；没装原生（浏览器里调试）就返回 false */
  function handOver(blob, name) {
    if (!isApp) return false;
    var real = name || ('civ-atlas-' + Date.now());
    var mime = (blob && blob.type) || 'application/octet-stream';
    A.toast('正在保存 ' + real);
    toBase64(blob, function (b64) {
      if (b64 == null) { A.toast('读不出这个文件'); return; }
      A.saveFile(real, mime, b64);
    });
    return true;
  }
  window.__civSave = handOver;

  function grab(url, cb) {
    var known = blobs.get(url);
    if (known) { cb(known); return; }
    var xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.responseType = 'blob';
    xhr.onload = function () { cb(xhr.response); };
    xhr.onerror = function () { cb(null); };
    xhr.send();
  }

  // 网页用 URL.createObjectURL + <a download> 交文件：捕获阶段拦下来
  document.addEventListener('click', function (ev) {
    var path = ev.composedPath ? ev.composedPath() : [ev.target];
    for (var i = 0; i < path.length; i++) {
      var n = path[i];
      if (!n || !n.tagName || n.tagName !== 'A') continue;
      var href = n.getAttribute && n.getAttribute('href');
      var dl = n.getAttribute && n.getAttribute('download');
      if (!href) return;
      var isBlobLike = href.indexOf('blob:') === 0 || href.indexOf('data:') === 0;
      if (!isBlobLike && dl == null) return;
      if (!isApp) return;
      ev.preventDefault();
      ev.stopPropagation();
      grab(href, function (b) {
        if (!b) { A.toast('取不到这个文件'); return; }
        handOver(b, dl || ('civ-atlas-' + Date.now()));
      });
      return;
    }
  }, true);

  // ---------------------------------------------------------------- 链接
  document.addEventListener('click', function (ev) {
    var path = ev.composedPath ? ev.composedPath() : [ev.target];
    for (var i = 0; i < path.length; i++) {
      var n = path[i];
      if (!n || !n.tagName || n.tagName !== 'A') continue;
      if (n.target && n.target !== '_self' && n.href) {
        if (!isApp) return;
        ev.preventDefault();
        A.openUrl(n.href);
      }
      return;
    }
  }, true);

  var rawOpen = window.open;
  window.open = function (url) {
    if (!isApp || !url) return rawOpen ? rawOpen.apply(window, arguments) : null;
    A.openUrl(String(url));
    return null;
  };

  // ---------------------------------------------------------------- 返回键
  var depth = 0;
  var push = history.pushState;
  history.pushState = function () {
    depth++;
    return push.apply(history, arguments);
  };
  window.addEventListener('popstate', function () { if (depth > 0) depth--; });

  function overlayOpen() {
    var sel = ['.ai-dialog', '[role="dialog"]', '.mask', '.sheet', '.fd', '.bk'];
    for (var i = 0; i < sel.length; i++) {
      var e = document.querySelector(sel[i]);
      if (e && e.offsetParent !== null) return true;
    }
    return false;
  }

  window.atlasBack = function () {
    // 网站自己用 Esc 关弹层、退面板
    try {
      (document.activeElement || document.body).dispatchEvent(new KeyboardEvent('keydown', {
        key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true
      }));
    } catch (e) {}
    setTimeout(function () {
      if (overlayOpen()) return;
      if (depth > 0) { depth--; history.back(); return; }
      A.finish();
    }, 60);
  };

  // 长按不弹系统的「复制链接」，地图上长按另有用途
  document.addEventListener('contextmenu', function (e) {
    var t = e.target;
    if (t && t.tagName !== 'INPUT' && t.tagName !== 'TEXTAREA') e.preventDefault();
  });
})();
