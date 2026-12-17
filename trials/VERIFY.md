# 验证

验证时间：2026-12-18 02:00（上海时间）；线上部分在推送后复核。

## 自动化测试

| 测试 | 结果 |
|---|---|
| 核心计算 `node tests/core.test.js` | 21/21 通过 |
| 界面 `node tests/ui.mjs`（本地 127.0.0.1） | 37/37 通过 |
| 界面 `node tests/ui.mjs`（线上 GitHub Pages） | 37/37 通过 |

界面测试覆盖（37 项）：两张 AI 图加载；10 个章节；首屏纯色测试三种画面读数（全白看不见、全绿变黄点、全黑看得见）；六类争议板 6 张瓦片且缺项合计与体检一致；填齐后争议板 6 类都显示「没有缺项」；页面无 `.rv` 滚动淡入元素；空表 19 处缺项；逐项填写后缺项归零；DP 未测被点名；异地发货新增证据缺项；模糊词进入体检；刷新保留；生成文案（逐口接口、观察条件、模糊词 0）；对话模板查出 3 个模糊词；带观察条件的「无坏点」不报；照片进度与保留；外箱尺寸；证据保留日期；成本核算（跟随披露表价格、净利 235.2 元、保本 563.39 元、鱼小铺 12.8 元、自定义费率）；对话自检（含 144.2）；JSON 下载；标签键盘切换；仓库榜 20 行与筛选/详情；设计系统榜 50 行与筛选；全球参照 3 列 11 条（9 条已核对原文、2 条仅摘要）+ 未核实清单；风险主题筛选；axe WCAG 2.0 A/AA 0 违规；390px 无横向溢出；手机缺项按钮；减少动效下轮播不自动切换；无脚本报错。

运行方式：`AXE_CORE=<axe-core 目录> node tests/ui.mjs <url> <outdir>`（全局 playwright + 本机 Chrome）。

## 数据与依据核对（2026-12-17 至 18）

- 设计系统榜：GitHub GraphQL API 取 77 个候选仓库的 star、许可、最新提交、归档状态，按 star 取前 50；筛选规则写在 `data/design-systems.js` 文件头。
- 动效参数：15 个来源（Material 3 源码 token、MUI、Carbon motion.tokens.json、Fluent、Chakra、Tailwind v4、Bootstrap 5.3.9、design.md 规范、apple-design-skill、Ant Design、HeroUI、Tachyons、Materialize、taste-skill、WCAG 2.2）逐条对照源文件或官方文档写入页面 09 节。
- 全球参照：EIZO 政策页与新闻稿、ASUS 保修页、Amazon Renewed、PayPal、EUR-Lex 2011/83/EU 与 2019/771 全文、英国 legislation.gov.uk 第 9/22 条、FTC 页面读到原文；Dell、LG 仅见搜索摘要，已在页面标注「仅见于搜索摘要」；ISO 9241-307、SJ/T 11343-2015、eBay、日本与中国大陆规则未读到原文，列在页面「没能核实」清单，未写入正文。

## 线上 HEAD 检查（推送后）

| 路径 | 状态 |
|---|---|
| / | 200 |
| styles.css | 200 |
| app.js | 200 |
| viz.js | 200 |
| lib/core.js | 200 |
| data/seed.js | 200 |
| data/repos.js | 200 |
| data/design-systems.js | 200 |
| data/global.js | 200 |
| media/hero.jpeg | 200 |
| media/pack.jpeg | 200 |
| report.md | 200 |
| .nojekyll | 200 |

## 部署说明

- GitHub Pages 只从 gh-pages 分支托管，没有使用 Actions；根目录有 .nojekyll。
- 本次改版（Keynote Bento）提交同时推到 main 与 gh-pages。
- 旧版的生成脚本（`_content.py`、`_template.html`、`_tool.html`）、内联图片包（`assets/img-data.js`）、旧 SVG 评分卡（`media/repos/`、`media/branches.svg`）和 `data/repos-ranked.json` 已移除；仓库评分数据改为 `data/repos.js`，配图改为 `media/hero.jpeg`、`media/pack.jpeg`。
- 对话里的费率、案例来源、标准编号都没有独立核验；费率与阈值均为建议值。
