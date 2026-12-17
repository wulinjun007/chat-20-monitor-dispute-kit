/* 可视化模块：纯色测试轮播、争议板、仓库榜、设计系统榜、全球参照、风险筛选、目录高亮。
   工具表单逻辑在 app.js；计算在 lib/core.js；数据在 data/。 */
(function () {
  var S = window.SEED || {}, C = window.MD, $ = function (id) { return document.getElementById(id); };
  var VIZ = window.VIZ = {};
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var fmt = function (n) { return Number(n).toLocaleString("zh-CN", { maximumFractionDigits: 2 }); };
  var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  VIZ.esc = esc; VIZ.fmt = fmt;
  var reduce = function () { return mq.matches; };

  /* 这里不做滚动揭示：瓦片不随滚动淡入，图表不随滚动生长，数字不随滚动跳动（依据见 09 节）。 */

  /* ---------- 目录高亮（滚动到哪一节，左侧缩略图就亮哪一张） ---------- */
  VIZ.spy = function () {
    var links = [].slice.call(document.querySelectorAll("#toc a")), secs = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
    var tick = false, cur = null;
    function update() {
      tick = false;
      var best = -1;
      secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= 150) best = i; });
      if (best < 0 && window.scrollY < 80) best = -1;
      if (best === cur) return;
      cur = best;
      links.forEach(function (a, i) { if (i === best) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    }
    window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  };

  /* ---------- 移动端目录抽屉 ---------- */
  VIZ.menu = function () {
    var btn = $("menu-btn"), rail = $("rail"), bd = $("backdrop"); if (!btn || !rail) return;
    function set(open) {
      rail.classList.toggle("open", open); if (bd) bd.classList.toggle("on", open);
      document.body.classList.toggle("menu-open", open); btn.setAttribute("aria-expanded", String(open));
      if (open) { var a = rail.querySelector('a[aria-current="true"]') || rail.querySelector("#toc a"); if (a) a.focus({ preventScroll: true }); }
    }
    btn.addEventListener("click", function () { set(!rail.classList.contains("open")); });
    if (bd) bd.addEventListener("click", function () { set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && rail.classList.contains("open")) { set(false); btn.focus(); } });
    rail.addEventListener("click", function (e) { if (e.target.closest("#toc a")) set(false); });
  };

  /* ---------- 首屏：纯色测试示意。一个常亮的红色子像素，在全白、全红画面上看不见 ---------- */
  VIZ.rig = function () {
    var rig = $("rig"); if (!rig) return;
    var order = ["black", "white", "red", "green", "blue"];
    var state = {
      black: { name: "全黑", dot: "#ff453a", on: true, text: "看得见：一个红点。" },
      white: { name: "全白", dot: "", on: false, text: "看不见。" },
      red: { name: "全红", dot: "", on: false, text: "看不见。" },
      green: { name: "全绿", dot: "#ffe14d", on: true, text: "看得见，但变成了黄点。" },
      blue: { name: "全蓝", dot: "#ff5ce1", on: true, text: "看得见，变成了品红点。" }
    };
    var sw = [].slice.call(rig.querySelectorAll(".swatch")), layers = {}, dot = rig.querySelector(".defect");
    [].forEach.call(rig.querySelectorAll(".layer"), function (l) { layers[l.classList[1].slice(2)] = l; });
    var tag = $("rig-tag"), text = $("rig-text"), play = $("rig-play"), idx = 0, timer = null, playing = !reduce(), inView = true;
    function show(k) {
      idx = order.indexOf(k);
      Object.keys(layers).forEach(function (n) { layers[n].classList.toggle("on", n === k); });
      dot.classList.toggle("on", state[k].on); dot.style.backgroundColor = state[k].dot || "transparent";
      sw.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.c === k)); });
      tag.textContent = state[k].name; text.textContent = state[k].text;
    }
    function arm() { clearInterval(timer); if (playing && inView && !reduce()) timer = setInterval(function () { show(order[(idx + 1) % order.length]); }, 2600); }
    function label() { play.setAttribute("aria-pressed", String(playing)); play.querySelector("span").textContent = playing ? "暂停轮播" : "播放轮播"; play.querySelector("use").setAttribute("href", playing ? "#i-pause" : "#i-play"); }
    sw.forEach(function (b) { b.addEventListener("click", function () { playing = false; show(b.dataset.c); label(); arm(); }); });
    if (play) play.addEventListener("click", function () { playing = !playing; label(); arm(); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { inView = es[0].isIntersecting; arm(); }, { threshold: 0 }).observe(rig);
    if (mq.addEventListener) mq.addEventListener("change", function () { playing = !reduce(); label(); arm(); });
    document.addEventListener("visibilitychange", arm);
    show("black"); label(); arm();
  };

  /* ---------- 六类争议板：随披露表实时更新缺项 ---------- */
  var DMETA = {
    D1: { icon: "i-eye", fix: "正面与边角特写 · 纯色测试 · 漏光说明" },
    D2: { icon: "i-plug", fix: "逐口接口实测 · 开机测试视频 · 刷新率实测" },
    D3: { icon: "i-box", fix: "打包检查表 · 打包全程视频 · 保价" },
    D4: { icon: "i-doc", fix: "披露表填全 · 模糊词检查 · 写明观察条件" },
    D5: { icon: "i-parts", fix: "配件全家福 · 逐项勾选有 / 无" },
    D6: { icon: "i-shield", fix: "SN 入镜 · 保留聊天记录 · 高价走验货或自提" }
  };
  VIZ.disputes = function () {
    var board = $("d-board"); if (!board || !S.disputes) return;
    board.innerHTML = S.disputes.map(function (d) {
      var m = DMETA[d.id] || {};
      return '<article class="tile d-tile sp4" role="listitem" id="tile-' + d.id + '" data-id="' + d.id + '" aria-labelledby="h-' + d.id + '">' +
        '<div class="d-top"><svg class="ic lg" aria-hidden="true"><use href="#' + m.icon + '"/></svg><span class="d-code">' + d.id + '</span><span class="d-count"><b>—</b>处缺项</span></div>' +
        '<h3 id="h-' + d.id + '">' + esc(d.name) + '</h3>' +
        '<p class="d-what">' + esc(d.what) + '</p>' +
        '<ul class="d-miss" aria-label="' + esc(d.name) + '的缺项"></ul>' +
        '<button class="d-more" type="button" aria-expanded="false" aria-controls="miss-' + d.id + '">看是哪些</button>' +
        '<p class="d-fix"><span>堵住它的证据</span>' + esc(m.fix) + '</p></article>';
    }).join("");
    // 缺项列表的 id 放到 ul 上，供 aria-controls 使用
    [].forEach.call(board.querySelectorAll(".d-tile"), function (t) {
      t.querySelector(".d-miss").id = "miss-" + t.dataset.id;
      t.querySelector(".d-more").addEventListener("click", function () {
        var open = t.dataset.open !== "true"; t.dataset.open = String(open);
        this.setAttribute("aria-expanded", String(open)); this.textContent = open ? "收起" : "看是哪些";
      });
    });
  };
  var LV = { "高": "h", "中": "m", "低": "l" };
  VIZ.syncRisk = function (R) {
    (R || []).forEach(function (r) {
      var t = $("tile-" + r.id); if (!t) return;
      var n = r.missing.length;
      t.classList.remove("lv-h", "lv-m", "lv-l"); t.classList.add("lv-" + (LV[r.level] || "l"));
      t.querySelector(".d-count").innerHTML = "<b>" + n + "</b>" + (n ? " 处缺项" : " 没有缺项");
      t.querySelector(".d-miss").innerHTML = n ? r.missing.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") : "<li>没有缺项。</li>";
    });
  };

  /* ---------- 通用筛选条 ---------- */
  function filterChips(host, list, onPick) {
    host.innerHTML = list.map(function (c, i) { return '<button class="fchip" type="button" aria-pressed="' + (i === 0) + '" data-f="' + esc(c.key) + '">' + esc(c.label) + "</button>"; }).join("");
    host.addEventListener("click", function (e) {
      var b = e.target.closest(".fchip"); if (!b) return;
      [].forEach.call(host.querySelectorAll(".fchip"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      onPick(b.dataset.f);
    });
  }

  /* ---------- 仓库榜：四段式条形 + 右侧详情 ---------- */
  VIZ.repos = function () {
    var list = $("rb-list"), det = $("rb-detail"), fil = $("rb-filters"), R = window.REPOS; if (!list || !det || !R || !R.length) return;
    var cats = { text: "文本检查", form: "表单与校验", media: "证据与视频", hw: "显示器硬件", pdf: "文档导出", commerce: "电商" };
    var cat = {};
    ["textlint/textlint", "btford/write-good", "get-alex/alex"].forEach(function (n) { cat[n] = "text"; });
    ["surveyjs/survey-library", "rjsf-team/react-jsonschema-form", "eclipsesource/jsonforms", "ajv-validator/ajv"].forEach(function (n) { cat[n] = "form"; });
    ["exiftool/exiftool", "FFmpeg/FFmpeg", "immich-app/immich", "photoprism/photoprism"].forEach(function (n) { cat[n] = "media"; });
    ["rockowitz/ddcutil", "linuxhw/EDID", "linuxhw/hw-probe", "emoacht/Monitorian"].forEach(function (n) { cat[n] = "hw"; });
    ["bpampuch/pdfmake", "Hopding/pdf-lib"].forEach(function (n) { cat[n] = "pdf"; });
    ["saleor/saleor", "Sylius/Sylius", "medusajs/medusa"].forEach(function (n) { cat[n] = "commerce"; });
    R.forEach(function (r) { r.cat = cat[r.name] || ""; });
    var chips = [{ key: "all", label: "全部 20" }].concat(Object.keys(cats).map(function (k) { return { key: k, label: cats[k] }; }));
    filterChips(fil, chips, function (f) {
      [].forEach.call(list.querySelectorAll(".rb"), function (b) { b.hidden = f !== "all" && b.dataset.cat !== f; });
      var sel = list.querySelector('.rb[aria-pressed="true"]');
      if (!sel || sel.hidden) { var first = list.querySelector(".rb:not([hidden])"); if (first) pick(first); }
    });
    function pick(b) {
      [].forEach.call(list.querySelectorAll(".rb"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      var r = R[+b.dataset.i];
      det.innerHTML =
        '<div class="rn"><a href="' + esc(r.url || "https://github.com/" + r.name) + '" target="_blank" rel="noopener">' + esc(r.name) + "</a></div>" +
        '<div style="display:flex;align-items:flex-end;gap:12px"><p class="score">' + r.total + '</p><span class="cap">总分 / 100</span><span class="chip ' + (r.status === "实测通过" ? "ok" : "") + '">' + esc(r.status) + "</span></div>" +
        '<dl><dt>业务适配</dt><dd>' + r.fit + " / 40</dd><dt>协同</dt><dd>" + r.col + " / 30</dd><dt>追踪恢复</dt><dd>" + r.run + " / 20</dd><dt>维护许可</dt><dd>" + r.mt + " / 10</dd>" +
        "<dt>Star</dt><dd>" + fmt(r.stars) + "</dd><dt>许可</dt><dd>" + esc(r.lic) + "</dd><dt>最新提交</dt><dd>" + esc(r.sha) + " · " + esc(r.date) + "</dd></dl>" +
        '<p style="margin-top:12px"><span class="klabel">可移植机制</span><br>' + esc(r.mech) + "</p>" +
        (r.note ? '<p><span class="klabel">备注</span><br>' + esc(r.note) + "</p>" : "");
    }
    list.innerHTML = R.map(function (r, i) {
      var full = "https://github.com/" + r.name;
      return '<button class="rb" type="button" data-i="' + i + '" data-cat="' + r.cat + '" aria-pressed="' + (i === 0) + '" aria-label="第 ' + r.rank + " 名 " + esc(r.name) + "，总分 " + r.total + '">' +
        '<span class="rk">' + r.rank + '</span><span class="rn">' + esc(r.name) + '</span><span class="score">' + r.total + "</span>" +
        '<span class="track" aria-hidden="true"><i class="s1" style="flex:' + r.fit + '"></i><i class="s2" style="flex:' + r.col + '"></i><i class="s3" style="flex:' + r.run + '"></i><i class="s4" style="flex:' + r.mt + '"></i></span>' +
        '<span class="rm"><span>★ ' + fmt(r.stars) + "</span><span>" + esc(r.lic.split("（")[0]) + '</span><span class="chip ' + (r.status === "实测通过" ? "ok" : "") + '">' + esc(r.status) + "</span></span></button>";
    }).join("");
    list.addEventListener("click", function (e) { var b = e.target.closest(".rb"); if (b) pick(b); });
    pick(list.querySelector(".rb"));
  };

  /* ---------- 设计系统榜：GitHub star 前 50 ---------- */
  VIZ.ds = function () {
    var host = $("ds-list"), fil = $("ds-filters"), D = window.DESIGN_SYSTEMS; if (!host || !D || !D.length) return;
    var max = Math.max.apply(null, D.map(function (d) { return d.stars; }));
    var types = []; D.forEach(function (d) { if (types.indexOf(d.type) < 0) types.push(d.type); });
    filterChips(fil, [{ key: "all", label: "全部 " + D.length }].concat(types.map(function (t) { return { key: t, label: t }; })), function (f) {
      [].forEach.call(host.querySelectorAll(".ds"), function (el) { el.hidden = f !== "all" && el.dataset.type !== f; });
    });
    host.innerHTML = D.map(function (d) {
      return '<div class="ds" role="listitem" data-type="' + esc(d.type) + '">' +
        '<span class="rk">' + d.rank + '</span><span class="rn" title="' + esc(d.name + " · " + d.type + (d.archived ? " · 已归档" : "")) + '"><a href="' + esc(d.url) + '" target="_blank" rel="noopener">' + esc(d.name) + "</a><small>" + esc(d.type) + (d.archived ? " · 已归档" : "") + "</small></span>" +
        '<span class="st" aria-label="' + fmt(d.stars) + ' star">' + (d.stars >= 1000 ? Math.round(d.stars / 100) / 10 + "k" : fmt(d.stars)) + "</span>" +
        '<span class="track" aria-hidden="true"><i style="width:' + (d.stars / max * 100).toFixed(2) + '%"></i></span></div>';
    }).join("");
  };

  /* ---------- 全球参照：按来源分四列 ---------- */
  VIZ.global = function () {
    var host = $("gl-board"), G = window.GLOBAL; if (!host || !G || !G.length) return;
    var icons = { standard: "i-ruler", vendor: "i-shield", platform: "i-tag", law: "i-scale" };
    var cols = []; G.forEach(function (g) { var c = g.col; if (!cols[c]) cols[c] = { key: c, title: g.colTitle, icon: icons[c] || "i-globe", items: [] }; cols[c].items.push(g); });
    host.innerHTML = Object.keys(cols).map(function (k) {
      var c = cols[k];
      return '<article class="tile light gl-col"><h3><svg class="ic" aria-hidden="true"><use href="#' + c.icon + '"/></svg>' + esc(c.title) + "</h3>" +
        c.items.map(function (g) {
          return '<div class="gl-item"><span class="chip ' + (g.status === "已核对原文" ? "ok" : g.status === "仅见于搜索摘要" ? "warn" : "bad") + '">' + esc(g.status) + "</span><b>" + esc(g.title) + "</b><p>" + esc(g.text) + "</p>" +
            (g.src && g.src.url ? '<p class="src">' + esc(g.src.label) + ' · <a href="' + esc(g.src.url) + '" target="_blank" rel="noopener">' + esc(g.src.host || g.src.url.replace(/^https?:\/\//, "").split("/")[0]) + "</a> · 核对 " + esc(g.checked) + "</p>" : "") + "</div>";
        }).join("") + "</article>";
    }).join("") + (window.GLOBAL_SUMMARY ? '<article class="tile light gl-sum"><h3>对卖家的三点启示（推断）</h3><ul class="dash">' + window.GLOBAL_SUMMARY.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></article>" : "") +
    (window.GLOBAL_UNVERIFIED ? '<article class="tile wide"><h3>没能核实、所以没写进正文的</h3><ul class="dash">' + window.GLOBAL_UNVERIFIED.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></article>" : "");
  };

  /* ---------- 风险筛选 ---------- */
  VIZ.risk = function () {
    var fil = $("risk-filters"), grid = $("risk-grid"), cnt = $("risk-count"); if (!fil || !grid) return;
    fil.addEventListener("click", function (e) {
      var b = e.target.closest(".fchip"); if (!b) return;
      [].forEach.call(fil.querySelectorAll(".fchip"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      var n = 0, names = [];
      [].forEach.call(grid.querySelectorAll(".risk"), function (r) { var on = b.dataset.f === "all" || r.dataset.theme === b.dataset.f; r.hidden = !on; if (on) { n++; names.push(r.querySelector("h3").textContent); } });
      cnt.textContent = "显示 " + n + " 项" + (b.dataset.f === "all" ? "" : "：" + names.join("、"));
    });
  };

  /* ---------- 分段控件滑块 ---------- */
  VIZ.syncSeg = function () {
    var seg = document.querySelector(".seg"), th = $("seg-thumb"); if (!seg || !th) return;
    var on = seg.querySelector('[role="tab"][aria-selected="true"]'); if (!on) return;
    th.style.width = on.offsetWidth + "px"; th.style.transform = "translateX(" + (on.offsetLeft - 3) + "px)";
  };

  /* ---------- 成本条：一串颜色表示成交价的去向 ---------- */
  var CK = [["商品成本", "k-cost"], ["平台服务费", "k-fee"], ["包装", "k-pack"], ["运费", "k-ship"], ["测试时间", "k-test"], ["退货预留", "k-risk"], ["净利润", "k-net"]];
  VIZ.costKey = function () { var k = $("c-key"); if (k) k.innerHTML = CK.map(function (c) { return "<span><i class=\"" + c[1] + '"></i>' + c[0] + "</span>"; }).join(""); };
  VIZ.costBar = function (r, p) {
    var bar = $("c-bar"); if (!bar) return;
    var parts = [["商品成本", p.cost, "k-cost"], ["平台服务费", r.fee, "k-fee"], ["包装", p.pack, "k-pack"], ["运费", p.ship, "k-ship"], ["测试时间", p.test, "k-test"], ["退货预留", p.risk, "k-risk"], ["其他", p.other, "k-fee"]].filter(function (x) { return x[1] > 0; });
    var spent = parts.reduce(function (s, x) { return s + x[1]; }, 0), max = Math.max(spent, p.price, 1);
    var html = parts.map(function (x) { return '<i class="' + x[2] + '" style="width:' + (x[1] / max * 100).toFixed(3) + '%"></i>'; }).join("");
    if (r.net >= 0) html += '<i class="k-net" style="width:' + (r.net / max * 100).toFixed(3) + '%"></i>';
    bar.innerHTML = html;
    bar.setAttribute("aria-label", "成交价 " + fmt(p.price) + " 元：各项成本合计 " + fmt(r.total) + " 元，" + (r.net >= 0 ? "净利润 " : "亏损 ") + fmt(Math.abs(r.net)) + " 元");
  };

  /* ---------- 对话自检：对话写的净利润区间 vs 复算区间 ---------- */
  VIZ.auditBar = function (nums) {
    var host = $("a-bar"); if (!host || !nums) return;
    var max = Math.max(nums.claimedHi, nums.hi, 1) * 1.04, pc = function (v) { return (v / max * 100).toFixed(2) + "%"; };
    function row(lab, lo, hi, cls, note) { return '<div class="cmp-row"><span class="lab">' + lab + '</span><div class="cmp-track"><i class="' + cls + '" style="left:' + pc(lo) + ";width:" + pc(hi - lo) + '"></i></div></div>'; }
    host.innerHTML = row("对话写的", nums.claimedLo, nums.claimedHi, "rng") + row("复算的", nums.lo, nums.hi, "rng") + row("低端差", nums.lo, nums.claimedLo, "gap") +
      '<p class="cmp-note">同一组成本，按对话自己的数字复算：净利润是 ' + fmt(nums.lo) + "–" + fmt(nums.hi) + " 元，低端比对话写的少 " + fmt(nums.gap) + " 元。红色段就是差的部分。</p>";
  };

  ["spy", "menu", "rig", "disputes", "repos", "ds", "global", "risk", "costKey"].forEach(function (k) { try { VIZ[k](); } catch (e) { if (window.console) console.error("viz." + k, e); } });
  window.addEventListener("resize", function () { VIZ.syncSeg(); });
})();
