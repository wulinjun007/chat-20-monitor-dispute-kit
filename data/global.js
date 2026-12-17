/* 全球参照：厂商坏点政策、平台成色分级、消费者法律。每条都在标注的日期打开原页读过原文；
   标「已核对原文」的是读到了页面正文，标「仅见于搜索摘要」的是原页拒绝访问或已下线、只在搜索引擎摘要里见到。
   读不到的条目列在 UNVERIFIED 里，不写进正文。核对于 2026-12-17 至 18。 */
window.GLOBAL = [
  { col: "vendor", colTitle: "厂商：几个坏点才给换", status: "已核对原文", checked: "2026-12-18",
    title: "EIZO：亮点零容忍，暗点不保",
    text: "政策写明「Bright sub-pixel defects: Zero bright pixels」。黑底上始终点亮的红、绿、蓝子像素算亮点；白底上始终发暗或变色的算暗点，「Dark sub-pixels are not covered by this policy」。判定条件：环境照度高于 500 lux（典型办公室），观看距离大于 35 cm。",
    src: { label: "EIZO 保修政策", url: "https://eizo.com/warranty", host: "eizo.com" } },
  { col: "vendor", colTitle: "厂商：几个坏点才给换", status: "已核对原文", checked: "2026-12-18",
    title: "EIZO：2015 年起亮点保证六个月",
    text: "官方新闻稿：「Under this warranty, no bright sub-pixels are allowed for six months from the date of purchase.」同文解释：亮点是「permanently “on”」的子像素——本站首屏那颗红点模拟的就是这种。",
    src: { label: "EIZO 新闻稿（2015-09-01）", url: "https://eizo.com/news/eizo-guarantees-zero-bright-pixels-for-six-months", host: "eizo.com" } },
  { col: "vendor", colTitle: "厂商：几个坏点才给换", status: "已核对原文", checked: "2026-12-18",
    title: "ASUS：3 到 5 个亮 / 暗点之内算合格",
    text: "保修页原文：「By ISO 9241-302 standards, ASUS conforms to the acceptance level between 3 to 5 defective bright/dark pixels.」不超过这个数目的面板「is considered as an acceptable LCD monitor」。同页另写：Premium 系列提供「Zero Bright Dot (ZBD) warranty」。这是型号 VA24DQFR 的保修页，其他型号以各自页面为准。",
    src: { label: "ASUS 保修页（VA24DQFR）", url: "https://www.asus.com/us/supportonly/va24dqfr/helpdesk_warranty", host: "asus.com" } },
  { col: "vendor", colTitle: "厂商：几个坏点才给换", status: "仅见于搜索摘要", checked: "2026-12-18",
    title: "Dell：Premium Panel Guarantee，一个亮点就换",
    text: "搜索摘要显示官方页面写有「zero tolerance for bright pixels on eligible displays. If you see even one bright pixel during your warranty period, we'll replace your display.」原页对自动化访问返回 403，正文没有读到，适用型号范围未核实。",
    src: { label: "Dell Display Pixel Guidelines", url: "https://www.dell.com/support/kbdoc/en-us/000126004/dell-display-pixel-guidelines", host: "dell.com" } },
  { col: "vendor", colTitle: "厂商：几个坏点才给换", status: "仅见于搜索摘要", checked: "2026-12-18",
    title: "LG：不超过 7 个坏点属出厂规格",
    text: "搜索摘要显示保修页写有「Dead Pixel not exceeding 7 dots is within factory specification and is not considered a defect under this warranty」。原页现在返回 404，正文没有读到。",
    src: { label: "LG Warranty Information", url: "https://www.lg.com/home/support/warrantyinformation", host: "lg.com" } },

  { col: "platform", colTitle: "平台：成色怎么分级", status: "已核对原文", checked: "2026-12-18",
    title: "Amazon Renewed：拿在 12 英寸外看",
    text: "外观等级全部用观看距离定义：「Premium or Excellent - no signs of cosmetic damage when held 12 inches away. Good - Light scratches, barely visible when holding the device 12 inches away. Acceptable - Scratches visible when holding the device 12 inches away and perceptible to the touch.」所有机器「professionally inspected and tested to work as expected」；收货 90 天内可换可退。",
    src: { label: "Amazon Renewed 说明页", url: "https://www.amazon.com/renewed", host: "amazon.com" } },
  { col: "platform", colTitle: "平台：成色怎么分级", status: "已核对原文", checked: "2026-12-17",
    title: "PayPal：「与描述显著不符」可以申诉",
    text: "买家保障条款列明两种可申诉情形，其中之一是「You received an item, but the item isn't what you ordered (referred to as a “Significantly Not as Described” claim)」。同一份条款里写明：线下当面交易、到店自取的付款不在 Item Not Received 保障范围内。",
    src: { label: "PayPal Purchase Protection（美国）", url: "https://www.paypal.com/us/legalhub/paypal/buyer-protection", host: "paypal.com" } },

  { col: "law", colTitle: "法律：买家有多少天", status: "已核对原文", checked: "2026-12-18",
    title: "欧盟：远程合同 14 天无理由退出",
    text: "消费者权利指令 2011/83/EU 第 9 条：「the consumer shall have a period of 14 days to withdraw from a distance or off-premises contract, without giving any reason」。指令里的义务对象是「trader」——第 2 条定义为为其贸易、业务、手艺或职业行事的人。公开拍卖是第 16 条列出的例外之一。",
    src: { label: "Directive 2011/83/EU", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32011L0083", host: "eur-lex.europa.eu" } },
  { col: "law", colTitle: "法律：买家有多少天", status: "已核对原文", checked: "2026-12-18",
    title: "欧盟：商品不符合同两年内可追责，一年内举证责任在卖家",
    text: "指令 (EU) 2019/771 第 10 条：「The seller shall be liable to the consumer for any lack of conformity which exists at the time when the goods were delivered and which becomes apparent within two years of that time.」第 11 条：交付后一年内显现的不符，推定交付时已存在，除非另有证明。序言第 43 条提到，成员国可以允许二手商品约定更短的责任期。",
    src: { label: "Directive (EU) 2019/771", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019L0771", host: "eur-lex.europa.eu" } },
  { col: "law", colTitle: "法律：买家有多少天", status: "已核对原文", checked: "2026-12-17",
    title: "英国：质量须「令人满意」，30 天内可拒收",
    text: "《2015 年消费者权益法》第 9 条：每份供货合同都视为包含「the quality of the goods is satisfactory」的条款，标准是合理之人认为令人满意，并要考虑「any description of the goods」和价格。第 22 条：行使短期拒收权的时限是「the end of 30 days」。",
    src: { label: "Consumer Rights Act 2015, s.9 / s.22", url: "https://www.legislation.gov.uk/ukpga/2015/15/section/22", host: "legislation.gov.uk" } },
  { col: "law", colTitle: "法律：买家有多少天", status: "已核对原文", checked: "2026-12-18",
    title: "美国 FTC：退货看卖家自己写的政策",
    text: "FTC 给买家的指引是：在收据、包装、保修卡或卖家网站上找退货政策和期限；「Many stores will not take returns or exchanges after a certain time, like 30 or 90 days.」过了商家的退货期限，有缺陷的商品可能要找厂家。",
    src: { label: "FTC：Solving Problems With a Business", url: "https://consumer.ftc.gov/articles/solving-problems-business-returns-refunds-and-other-resolutions", host: "consumer.ftc.gov" } }
];

/* 对卖家的启示：本站的推断，不是上面任何一家的原话。 */
window.GLOBAL_SUMMARY = [
  "厂商只对常亮的亮点零容忍，暗点常常不保——所以黑白两色都要测，亮点和暗点分开写。",
  "Amazon 用「拿在 12 英寸外看」定成色，EIZO 用「照度 >500 lux、距离 >35 cm」做判定条件。「轻微划痕」没法核对，距离和照度可以。卷宗里「关灯、亮度约 50%、观察距离」四个字段就是照这个思路。",
  "上面几部法律的义务对象都是经营者。个人卖家遇到纠纷，适用的多半是平台规则和支付渠道的条款——证据按平台的口径准备。"
];

/* 读不到原文、所以没有写进正文的条目。 */
window.GLOBAL_UNVERIFIED = [
  "ISO 9241-307 的现行状态和像素故障等级：iso.org 与 BSI 的页面都拒绝自动读取。ASUS 页面引用的是 ISO 9241-302。",
  "SJ/T 11343-2015 是否含坏点条款：没有找到能读取的官方来源。",
  "eBay 的成色分级定义和 Money Back Guarantee：帮助页地址没对上，页面报错。",
  "日本、中国大陆关于个人之间二手交易的规则：没有找到能读取的官方页面。",
  "Samsung、Acer、ViewSonic、BenQ 的坏点政策：未逐一核对。"
];
