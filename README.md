# 对话 20｜二手显示器争议卷宗

线上：https://wulinjun007.github.io/chat-20-monitor-dispute-kit/

把一段 Grok 对话（二手显示器的六类交易争议 + 五份模板 + 成本示例）做成可填写的卷宗。对话内容标注「来源：用户 Grok 对话，未独立核验」，费率和阈值都是建议值。

- 工具：披露表 + 六类争议体检 / 介绍文案生成 + 模糊词检查 / 照片视频清单 / 打包检查 + 外箱尺寸 + 证据保留日期 / 成本核算 / 对话自检
- 测试：`node tests/core.test.js`；`node tests/ui.mjs <url> <outdir>`（Playwright + axe）
- 试跑：`trials/t1_textlint.sh`（textlint + prh）、`trials/t2_exiftool.sh`（exiftool）、`trials/t3_survey.mjs`（SurveyJS）
- 报告：`report.md`；去 AI 味记录：`iterations/ROUND_LOG.md`
- 部署：gh-pages 分支直接托管（无 Actions），根目录有 .nojekyll

视觉风格：「证据卷宗·马尼拉文件夹」。配图两张为 AI 生成，已在页面标注。

许可：代码 MIT（见 LICENSE）。
