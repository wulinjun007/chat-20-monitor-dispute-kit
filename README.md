# 对话 20｜二手显示器争议卷宗

线上：https://wulinjun007.github.io/chat-20-monitor-dispute-kit/

把一段 Grok 对话（二手显示器的六类交易争议 + 五份模板 + 成本示例）做成可填写的卷宗。对话内容标注「来源：用户 Grok 对话，未独立核验」，费率和阈值都是建议值。

- 工具：披露表 + 六类争议体检 / 介绍文案生成 + 模糊词检查 / 照片视频清单 / 打包检查 + 外箱尺寸 + 证据保留日期 / 成本核算 / 对话自检
- 页面：首屏纯色测试示意 · 六类争议板（随表单实时联动）· 证据链 · 01 方案 · 02 年薪四档 · 03 GitHub 仓库调研 · 全球参照 · 04 第一性原理 · 05 卷宗 · 06 100 倍放大 · 07 20 项风险（按主题筛选）· 08 思维模型 · 09 去 AI 味 + 设计依据 · 10 验证
- 数据：`data/seed.js`（对话原始材料）· `data/repos.js`（20 个仓库评分）· `data/design-systems.js`（GitHub star 前 50 的设计系统与组件库，API 抓取于 2026-12-17）· `data/global.js`（厂商 / 平台 / 法律参照，逐条标注是否读到原文）
- 测试：`node tests/core.test.js`；`node tests/ui.mjs <url> <outdir>`（全局 playwright + 本机 Chrome + axe-core；axe 可用 `AXE_CORE=<axe-core 目录>` 指定）
- 试跑：`trials/t1_textlint.sh`（textlint + prh）、`trials/t2_exiftool.sh`（exiftool）、`trials/t3_survey.mjs`（SurveyJS）
- 报告：`report.md`（原对话调研报告）；去 AI 味与改版记录：`iterations/ROUND_LOG.md`；验证记录：`trials/VERIFY.md`
- 部署：gh-pages 分支直接托管（无 Actions），根目录有 .nojekyll

视觉风格：Keynote Bento 幻灯片（黑舞台 + 明暗瓦片 + 五种纯色测试色），版式参考 appleslides.com 收录的 Apple 发布会 Bento 幻灯片。左侧为幻灯片缩略图式目录。配图两张为 AI 生成，已在页面标注（`media/hero.jpeg`、`media/pack.jpeg`）。

动效只保留两处：首屏进场一次（位移，无透明度变化）；对操作的即时反馈（150–400 ms）。不做滚动淡入、数字滚动、视差；`prefers-reduced-motion` 下全部静止、内容不隐藏。参数出处见页面 09 节。

许可：代码 MIT（见 LICENSE）。
