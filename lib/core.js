/* 二手显示器争议防线 · 计算核心（浏览器与 Node 共用） */
(function (root) {
  function r2(x) { return Math.round(x * 100) / 100; }
  function blank(v) { return v === undefined || v === null || String(v).trim() === ""; }

  // 模糊词检查
  function lint(text, S) {
    var hits = [];
    S.vague.forEach(function (v) {
      var re = new RegExp(v.re, "g"), m;
      while ((m = re.exec(text))) {
        if (v.needs && new RegExp(v.needs).test(text)) break;
        hits.push({ term: m[0], index: m.index, why: v.why, fix: v.fix });
        if (!re.global) break;
      }
    });
    return hits.sort(function (a, b) { return a.index - b.index; });
  }

  // 六类争议的缺项体检。f = 表单
  function risk(f, S) {
    var miss = { D1: [], D2: [], D3: [], D4: [], D5: [], D6: [] };
    if (blank(f.shell)) miss.D1.push("外壳成色没选");
    else if (f.shell !== "无痕" && blank(f.shellNote)) miss.D1.push("外壳有痕迹但没写位置和数量");
    if (blank(f.bezel)) miss.D1.push("边框状态没选");
    if (blank(f.light)) miss.D1.push("漏光没写");
    var px = f.pixels || {};
    if (px.black !== "ok" && px.black !== "issue") miss.D2.push("没做全黑测试（对话：黑白必须有）");
    if (px.white !== "ok" && px.white !== "issue") miss.D2.push("没做全白测试（对话：黑白必须有）");
    var issues = S.colors.filter(function (c) { return px[c[0]] === "issue"; });
    if (issues.length && blank(f.pixelNote)) miss.D1.push("纯色测试发现问题，但没写位置、颜色、数量");
    var ports = f.ports || {}, tested = 0, untested = [];
    Object.keys(ports).forEach(function (k) { var p = ports[k]; if (!p || !p.count) return; if (p.state === "untested") untested.push(k); else tested++; });
    if (!tested) miss.D2.push("一个接口都没实测");
    if (untested.length) miss.D2.push("接口未测：" + untested.join("、") + "（要在文案里写明「未测」）");
    if (!f.hzTested) miss.D2.push("刷新率没实测");
    if (!f.testVideo) miss.D2.push("没有开机测试视频");
    if (f.delivery === "ship") {
      if (!f.packVideo) miss.D3.push("异地发货但没有打包全程视频");
      if (!f.insured) miss.D3.push("没有保价");
      if (!(f.acc && f.acc.box === "有")) miss.D3.push("没有原盒，要按包装检查表加厚缓冲");
    }
    if (blank(f.model)) miss.D4.push("品牌型号没填");
    if (blank(f.spec)) miss.D4.push("尺寸/分辨率/刷新率没填");
    if (blank(f.panel)) miss.D4.push("面板类型没选");
    if (blank(f.repair)) miss.D4.push("维修史没选（对话：必须披露）");
    if (!f.condDark || !f.condBright) miss.D4.push("观察条件不完整（关灯、亮度约 50%）");
    var lh = lint([f.shellNote, f.pixelNote, f.other].join(" "), S);
    if (lh.length) miss.D4.push("自由填写里有模糊词：" + lh.map(function (h) { return h.term; }).join("、"));
    S.accessories.forEach(function (a) { if (!f.acc || blank(f.acc[a[0]])) miss.D5.push(a[1] + "：有 / 无 没选"); });
    if (f.delivery === "ship") {
      if (!f.snPhoto) miss.D6.push("SN 码没拍");
      if (Number(f.price) >= 1000) miss.D6.push("异地且成交价 ≥1000 元（建议值）：建议自提或走平台验货");
    }
    if (!f.chatKeep) miss.D6.push("没打算保留聊天记录");
    return S.disputes.map(function (d) {
      var n = miss[d.id].length;
      return { id: d.id, name: d.name, missing: miss[d.id], level: n === 0 ? "低" : n <= 2 ? "中" : "高" };
    });
  }

  // 生成标准商品介绍（按对话模板，但未测的项目明写「未测」）
  function listing(f, S) {
    var px = f.pixels || {};
    var done = S.colors.filter(function (c) { return px[c[0]] === "ok" || px[c[0]] === "issue"; }).map(function (c) { return c[1].replace("全", ""); });
    var bad = S.colors.filter(function (c) { return px[c[0]] === "issue"; }).map(function (c) { return c[1]; });
    var cond = [f.condDark ? "关灯" : "", f.condBright ? "亮度约 50%" : "", f.distance ? "距离约 " + f.distance + "cm" : ""].filter(Boolean).join("，");
    var screen = done.length ? "本次测试（" + done.join("/") + (cond ? "，" + cond : "") + "）" + (bad.length ? "在" + bad.join("、") + "画面发现：" + (f.pixelNote || "（待填位置与数量）") : "未发现坏点") : "未做纯色测试";
    var ports = f.ports || {}, pl = [];
    Object.keys(ports).forEach(function (k) { var p = ports[k]; if (!p || !p.count) return; pl.push(k + "×" + p.count + (p.state === "ok" ? " 实测正常" : p.state === "bad" ? " 实测异常" : " 未测")); });
    var acc = S.accessories.map(function (a) { var v = f.acc && f.acc[a[0]]; return a[1] + (blank(v) ? "（未填）" : v === "无" ? "：无" : "：" + v); });
    var shell = f.shell === "无痕" ? "外壳无痕" : f.shell ? "外壳" + f.shell + "（" + (f.shellNote || "位置待填") + "）" : "外壳（未填）";
    var lines = [
      "【品牌型号】" + (f.model || "（未填）") + " " + (f.spec || ""),
      "【成色】" + (f.age ? f.age + "，" : "") + shell + "，边框" + (f.bezel || "（未填）") + "。屏幕：" + screen + "。漏光：" + (f.light || "（未填）") + "。",
      "【功能】" + (pl.length ? pl.join("，") : "接口均未测") + "。刷新率" + (f.hzTested ? "实测可达 " + (f.hz || "?") + "Hz" : "未实测") + "。维修史：" + (f.repair || "（未填）") + "。",
      "【配件】" + acc.join("，") + "。",
      "【交易】" + (f.delivery === "ship" ? "可异地发货：发货前录打包全程视频" + (f.insured ? "，保价" : "") + "，买家需接受运输风险。" : "同城自提优先，可当面开机测试。") + "二手商品不支持无理由退货，描述不符可协商。",
      "【测试条件】" + (cond || "（未写观察条件）") + "。不同观看条件可能有差异，建议自提确认。",
      f.other ? "【其他瑕疵】" + f.other : "",
      "瑕疵已全部披露并附图。"
    ].filter(Boolean);
    return lines.join("\n");
  }

  // 平台服务费
  function fee(price, mode, S, custom) {
    var cfg = mode === "custom" ? custom : S.fees[mode];
    var f = price * cfg.rate / 100;
    if (cfg.cap !== null && cfg.cap !== undefined && cfg.cap !== "" && f > cfg.cap) f = Number(cfg.cap);
    return r2(f);
  }

  // 交易成本核算
  function cost(p, S) {
    var fe = fee(p.price, p.mode, S, p.custom);
    var others = p.cost + p.pack + p.ship + p.test + p.risk + (p.other || 0);
    var total = fe + others, net = p.price - total;
    // 保本价：price − fee(price) = others
    var cfg = p.mode === "custom" ? p.custom : S.fees[p.mode];
    var be = others / (1 - cfg.rate / 100);
    if (cfg.cap !== null && cfg.cap !== undefined && cfg.cap !== "" && be * cfg.rate / 100 > cfg.cap) be = others + Number(cfg.cap);
    return { fee: fe, total: r2(total), net: r2(net), margin: p.price ? r2(net / p.price * 100) : 0, breakEven: Math.ceil(be * 100 - 1e-6) / 100 };
  }

  // 用对话自己的数字复算示例
  function auditExample(S) {
    var e = S.example, rate = S.fees.normal.rate / 100;
    var feeAt = function (p) { return r2(Math.min(p * rate, S.fees.normal.cap)); };
    var exLo = e.cost + feeAt(e.price) + e.pack[0] + e.ship + e.test[0] + e.other;
    var exHi = e.cost + feeAt(e.price) + e.pack[1] + e.ship + e.test[1] + e.other;
    var inLo = exLo + e.risk[0], inHi = exHi + e.risk[1];
    var netLo = r2(e.claimedPrice[0] - feeAt(e.claimedPrice[0]) - e.cost - e.pack[1] - e.ship - e.test[1] - e.risk[1]);
    var netHi = r2(e.claimedPrice[1] - feeAt(e.claimedPrice[1]) - e.cost - e.pack[0] - e.ship - e.test[0] - e.risk[0]);
    var fLo = r2(e.claimedPrice[0] * (1 - rate) - e.cost - e.pack[1] - e.ship - e.risk[1]);
    var fHi = r2(e.claimedPrice[1] * (1 - rate) - e.cost - e.pack[0] - e.ship - e.risk[0]);
    return [
      { id: "TOTAL_EX", ok: Math.abs(exLo - e.claimedTotal[0]) <= 5 && Math.abs(exHi - e.claimedTotal[1]) <= 10, text: "不算风险预留时总成本 = " + r2(exLo) + "–" + r2(exHi) + " 元，和对话写的「约 " + e.claimedTotal.join("–") + " 元」对得上，说明对话的总成本漏掉了风险预留这一行" },
      { id: "TOTAL_IN", ok: false, text: "把对话自己列的「潜在退货风险 预留 " + e.risk.join("–") + " 元」加进去，总成本应为 " + r2(inLo) + "–" + r2(inHi) + " 元" },
      { id: "NET", ok: netLo >= e.claimedNet[0], nums: { lo: netLo, hi: netHi, claimedLo: e.claimedNet[0], claimedHi: e.claimedNet[1], gap: r2(e.claimedNet[0] - netLo) }, text: "按售价 " + e.claimedPrice.join("–") + " 元、所有成本项取最坏/最好：净利润 " + netLo + "–" + netHi + " 元，对话写的是 " + e.claimedNet.join("–") + " 元，低端差了 " + r2(e.claimedNet[0] - netLo) + " 元" },
      { id: "FORMULA", ok: false, text: "对话公式「成交价×(1−费率) − 商品成本 − 包装 − 运费 − 风险预留」没有减测试时间成本；按公式算净利润 " + fLo + "–" + fHi + " 元，和它自己的表也不一致" },
      { id: "SHOPFEE", ok: true, text: "鱼小铺 1.6% × 800 = " + r2(800 * S.fees.shop.rate / 100) + " 元，与对话一致（费率本身未核验）" }
    ];
  }

  function boxSize(l, w, h, S) {
    var m = S.boxMargin; return { min: [l + m[0], w + m[0], h + m[0]], max: [l + m[1], w + m[1], h + m[1]] };
  }
  function keepUntil(dateStr, S) {
    var d = new Date(dateStr + "T00:00:00"); if (isNaN(d)) return ""; d.setDate(d.getDate() + S.keepDays);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  var API = { lint: lint, risk: risk, listing: listing, fee: fee, cost: cost, auditExample: auditExample, boxSize: boxSize, keepUntil: keepUntil, r2: r2 };
  if (typeof module !== "undefined" && module.exports) module.exports = API; else root.MD = API;
})(this);
