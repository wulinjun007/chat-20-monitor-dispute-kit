(function () {
  var S = window.SEED, C = window.MD, V = window.VIZ || {}, $ = function (id) { return document.getElementById(id); };
  var esc = V.esc || function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var yuan = function (x) { return (x < 0 ? "−" : "") + Math.abs(x).toLocaleString("zh-CN", { maximumFractionDigits: 2 }) + " 元"; };
  var KEY = "c20-form-v1", KP = "c20-photo-v1", KK = "c20-pack-v1";
  var load = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };

  var tabs = [].slice.call(document.querySelectorAll("[role=tab]"));
  function openTab(b) {
    tabs.forEach(function (t) { var on = t === b; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; var p = $(t.dataset.pane); p.hidden = !on; p.classList.toggle("on", on); });
    if ($("rk-pill")) pillSync(); if (V.syncSeg) V.syncSeg();
  }
  tabs.forEach(function (b, i) {
    b.addEventListener("click", function () { openTab(b); });
    b.addEventListener("keydown", function (e) { var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { var n = tabs[(i + d + tabs.length) % tabs.length]; openTab(n); n.focus(); } });
  });

  // 动态表单部分
  $("fm-colors").innerHTML = S.colors.map(function (c) {
    return '<fieldset class="cl cl-' + c[0] + '"><legend>' + c[1] + '</legend>' + [["untested", "未测"], ["ok", "无异常"], ["issue", "有问题"]].map(function (o) { return '<label class="chk"><input type="radio" name="px-' + c[0] + '" value="' + o[0] + '"' + (o[0] === "untested" ? " checked" : "") + "> " + o[1] + "</label>"; }).join("") + "</fieldset>";
  }).join("");
  $("fm-ports").innerHTML = S.ports.map(function (p) {
    return '<div class="pt"><b>' + p + '</b><label>数量<input type="number" min="0" max="6" name="pc-' + p + '" value="0" class="sm"></label><label>状态<select name="ps-' + p + '" aria-label="' + p + ' 状态"><option value="untested">未测</option><option value="ok">实测正常</option><option value="bad">实测异常</option></select></label></div>';
  }).join("");
  $("fm-acc").innerHTML = S.accessories.map(function (a) {
    var opts = a[0] === "stand" ? ["原装", "通用", "无"] : ["有", "无"];
    return "<label>" + a[1] + '<select name="acc-' + a[0] + '"><option value="">请选择</option>' + opts.map(function (o) { return "<option>" + o + "</option>"; }).join("") + "</select></label>";
  }).join("");

  var fm = $("fm"), costTouched = false, formInView = false;
  function pillSync() { $("rk-pill").hidden = $("p-form").hidden || !formInView; }
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { formInView = es[0].isIntersecting; pillSync(); }).observe(fm);
  function read() {
    var f = { pixels: {}, ports: {}, acc: {} };
    [].forEach.call(fm.elements, function (el) {
      if (!el.name) return;
      var v = el.type === "checkbox" ? el.checked : el.value;
      if (el.type === "radio") { if (el.checked) f.pixels[el.name.slice(3)] = el.value; return; }
      if (el.name.indexOf("pc-") === 0) { var k = el.name.slice(3); f.ports[k] = f.ports[k] || {}; f.ports[k].count = +el.value || 0; return; }
      if (el.name.indexOf("ps-") === 0) { var k2 = el.name.slice(3); f.ports[k2] = f.ports[k2] || {}; f.ports[k2].state = el.value; return; }
      if (el.name.indexOf("acc-") === 0) { f.acc[el.name.slice(4)] = el.value; return; }
      f[el.name] = v;
    });
    return f;
  }
  function write(f) {
    [].forEach.call(fm.elements, function (el) {
      if (!el.name) return;
      if (el.type === "radio") { el.checked = (f.pixels || {})[el.name.slice(3)] === el.value; return; }
      if (el.name.indexOf("pc-") === 0) { el.value = ((f.ports || {})[el.name.slice(3)] || {}).count || 0; return; }
      if (el.name.indexOf("ps-") === 0) { el.value = ((f.ports || {})[el.name.slice(3)] || {}).state || "untested"; return; }
      if (el.name.indexOf("acc-") === 0) { el.value = (f.acc || {})[el.name.slice(4)] || ""; return; }
      if (el.type === "checkbox") el.checked = !!f[el.name]; else if (f[el.name] !== undefined) el.value = f[el.name];
    });
  }
  function refresh() {
    var f = read(); localStorage.setItem(KEY, JSON.stringify(f));
    var R = C.risk(f, S), total = R.reduce(function (s, r) { return s + r.missing.length; }, 0);
    var hi = R.filter(function (r) { return r.level === "高"; }).length;
    $("rk").innerHTML =
      '<span class="chip">A · 争议体检</span>' +
      '<p class="big">' + total + ' <small>处缺项</small></p>' +
      '<p class="cap">' + (total ? "其中 " + hi + " 类高风险。每一处缺项，都是买家以后可以说「你没告诉我」的地方。" : "六类都没有缺项。仍建议自提或当面验货。") + "</p>" +
      '<div class="rk-list">' + R.map(function (r) {
        return '<details class="rk lv-' + (r.level === "高" ? "h" : r.level === "中" ? "m" : "l") + '" data-id="' + r.id + '"' + (r.missing.length ? " open" : "") + "><summary><span class=\"lv\">" + r.level + "</span>" + r.name + "<em>" + r.missing.length + " 项</em></summary>" + (r.missing.length ? "<ul>" + r.missing.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul>" : "<p>没有缺项</p>") + "</details>";
      }).join("") + "</div>";
    $("rk-n").textContent = total; pillSync();
    if (V.syncRisk) V.syncRisk(R);
    if (!costTouched && Number(f.price) > 0) { $("c-price").value = f.price; if (typeof cost === "function") cost(); }
    var txt = C.listing(f, S); $("cp-out").value = txt;
    var lh = C.lint(txt, S); $("cp-meta").textContent = txt.length + " 字；生成文案里模糊词 " + lh.length + " 处" + (lh.length ? "（来自你填的说明：" + lh.map(function (h) { return h.term; }).join("、") + "）" : "");
  }
  fm.addEventListener("input", refresh); fm.addEventListener("change", refresh);
  write(load(KEY, {}));
  $("fm-reset").addEventListener("click", function () { if (confirm("清空披露表？")) { localStorage.removeItem(KEY); fm.reset(); costTouched = false; refresh(); } });
  $("fm-json").addEventListener("click", function () { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(read(), null, 1)], { type: "application/json" })); a.download = "显示器披露表-" + new Date().toISOString().slice(0, 10) + ".json"; a.click(); });
  $("fm-imp").addEventListener("change", function (e) { var file = e.target.files[0]; if (!file) return; file.text().then(function (t) { try { write(JSON.parse(t)); refresh(); } catch (err) { alert("不是有效的 JSON 文件"); } }); });
  $("cp-copy").addEventListener("click", function () { var t = $("cp-out"); t.select(); (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(function () { $("cp-copy").textContent = "已复制"; }, function () { document.execCommand("copy"); $("cp-copy").textContent = "已复制"; }); setTimeout(function () { $("cp-copy").textContent = "复制"; }, 1500); });

  // 模糊词检查
  function ln() {
    var t = $("ln-in").value, h = C.lint(t, S);
    $("ln-out").innerHTML = !t.trim() ? "" : h.length ? h.map(function (x) { return '<li><mark>' + esc(x.term) + "</mark> " + esc(x.why) + '<br><span class="fix">改成：' + esc(x.fix) + "</span></li>"; }).join("") : '<li class="okline">没有发现清单里的模糊词。</li>';
  }
  $("ln-in").addEventListener("input", ln);
  $("ln-demo").addEventListener("click", function () { $("ln-in").value = S.template; ln(); });

  // 清单（照片格子里配一张线描小图，一眼认出要拍什么）
  var PHOTO_ICONS = ["i-front", "i-back", "i-side", "i-corner", "i-grid5", "i-ports", "i-parts", "i-defect", "i-box"], VIDEO_ICONS = ["i-film", "i-camera"];
  function checklist(listId, items, key, render) {
    var st = load(key, {});
    $(listId).innerHTML = items.map(function (it, i) { return '<li><label class="chk"><input type="checkbox" data-i="' + i + '"' + (st[i] ? " checked" : "") + "> " + render(it, i) + "</label></li>"; }).join("");
    $(listId).addEventListener("change", function (e) { var i = e.target.dataset.i; if (i === undefined) return; st[i] = e.target.checked; localStorage.setItem(key, JSON.stringify(st)); prog(); });
    return st;
  }
  var phSt = checklist("ph-list", S.photos, KP, function (x, i) { return '<svg class="ic lg" aria-hidden="true"><use href="#' + PHOTO_ICONS[i] + '"/></svg><span>' + esc(x) + "</span>"; });
  var vdSt = checklist("vd-list", S.videos, KP + "-v", function (x, i) { return '<svg class="ic" aria-hidden="true"><use href="#' + VIDEO_ICONS[i] + '"/></svg><span>' + esc(x) + "</span>"; });
  function prog() {
    var n = $("ph-list").querySelectorAll("input:checked").length, t = S.photos.length, v = $("vd-list").querySelectorAll("input:checked").length;
    $("ph-bar").style.width = n / t * 100 + "%"; $("ph-n").textContent = "照片 " + n + " / " + t + " · 视频 " + v + " / " + S.videos.length;
    $("ph-big").textContent = "照片 " + n + " / " + t + " · 视频 " + v + " / " + S.videos.length;
    $("ph-big").nextElementSibling.textContent = n >= 8 ? "齐了。第 9 张（打包前状态）可选，和打包视频对得上才有用。" : "还差 " + (t - n) + " 张。黑白纯色必须拍，其余按顺序来。";
  }
  checklist("pk-list", S.pack, KK, function (x) { return "<b>" + esc(x[0]) + "</b>　" + esc(x[1]); });
  prog();

  function box() {
    var l = +$("bx-l").value || 0, w = +$("bx-w").value || 0, h = +$("bx-h").value || 0, b = C.boxSize(l, w, h, S);
    $("bx-out").textContent = "外箱内尺寸 " + b.min.join("×") + " 到 " + b.max.join("×") + " cm";
  }
  ["bx-l", "bx-w", "bx-h"].forEach(function (id) { $(id).addEventListener("input", box); }); box();
  $("kp-date").addEventListener("input", function () { var d = C.keepUntil($("kp-date").value, S); $("kp-out").textContent = d ? "打包视频、聊天记录至少保留到 " + d : ""; });

  // 成本
  function cost() {
    var mode = $("c-mode").value; $("c-custom").hidden = mode !== "custom";
    var p = { price: +$("c-price").value || 0, cost: +$("c-cost").value || 0, mode: mode, custom: { rate: +$("c-rate").value || 0, cap: $("c-cap").value === "" ? null : +$("c-cap").value }, pack: +$("c-pack").value || 0, ship: +$("c-ship").value || 0, test: +$("c-test").value || 0, risk: +$("c-risk").value || 0, other: +$("c-other").value || 0 };
    var r = C.cost(p, S);
    $("c-note").textContent = mode === "custom" ? "按你填的费率计算。" : S.feeNote;
    $("c-out").innerHTML = '<span class="chip">E · 成本核算</span><p class="big ' + (r.net < 0 ? "neg" : "") + '">' + yuan(r.net) + '</p><p class="cap">净利润（利润率 ' + r.margin + '%）</p><dl class="kv"><dt>平台服务费</dt><dd>' + yuan(r.fee) + "</dd><dt>总成本</dt><dd>" + yuan(r.total) + '</dd><dt>保本成交价</dt><dd id="c-be">' + yuan(r.breakEven) + "</dd></dl>";
    if (V.costBar) V.costBar(r, p);
  }
  $("c-price").addEventListener("input", function () { costTouched = true; });
  ["c-price", "c-cost", "c-mode", "c-rate", "c-cap", "c-pack", "c-ship", "c-test", "c-risk", "c-other"].forEach(function (id) { $(id).addEventListener("input", cost); $(id).addEventListener("change", cost); });

  var audit = C.auditExample(S);
  $("a-out").innerHTML = audit.map(function (f) { return '<li class="' + (f.ok ? "ok" : "bad") + '" data-id="' + f.id + '"><span class="st">' + (f.ok ? "对得上" : "有出入") + "</span>" + esc(f.text) + "</li>"; }).join("");
  $("a-claims").innerHTML = S.claims.map(function (c) { return "<li>" + esc(c.text) + " <em>（" + c.status + "）</em></li>"; }).join("") + "<li>" + esc(S.standardNote) + "</li>";
  var net = audit.filter(function (f) { return f.id === "NET"; })[0];
  if (V.auditBar && net && net.nums) V.auditBar(net.nums);

  refresh(); cost(); if (V.syncSeg) V.syncSeg();
})();
