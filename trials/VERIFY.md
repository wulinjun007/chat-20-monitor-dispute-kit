# 验证

验证时间：2026-12-17 16:12（上海时间）

## 自动化测试

| 测试 | 结果 |
|---|---|
| 核心计算 `node tests/core.test.js` | 21/21 通过 |
| 界面 `node tests/ui.mjs`（本地 127.0.0.1） | 28/28 通过 |
| 界面 `node tests/ui.mjs`（线上 GitHub Pages） | 28/28 通过 |

界面测试覆盖：两张 AI 图加载、10 个章节、空表缺项数、逐项填写后缺项归零、DP 未测被点名、异地发货新增证据缺项、模糊词进入体检、刷新保留、生成文案（逐口接口、观察条件、模糊词 0）、对话模板查出 3 个模糊词、带观察条件的「无坏点」不报、照片进度与保留、外箱尺寸、证据保留日期、成本核算（跟随披露表价格、净利、保本价、鱼小铺费率、自定义费率）、对话自检、JSON 下载、标签键盘切换、axe WCAG A/AA 0 违规、390px 无横向溢出、手机缺项按钮、无脚本报错。

## Top 3 试跑

| 仓库 | 结果 | 证据 |
|---|---|---|
| textlint/textlint | 实测通过 | trials/t1_result.json：对话模板第 2 行「轻微使用痕迹」、第 3 行「所有接口」、第 8 行「完美」 |
| exiftool/exiftool | 实测通过 | trials/t2_result.json：exiftool 13.69 写入并读回拍摄时间 2026:12:17 14:05:00 / 2025:03:02 09:00:00 |
| surveyjs/survey-library | 实测通过 | trials/t3_result.json：只填型号 → 缺 6 项；纯色只测白 → 至少选 2 项；填齐 → 通过 |

## 线上 HEAD 检查

| 路径 | 状态 |
|---|---|
| / | 200 |
| report.md | 200 |
| app.js | 200 |
| lib/core.js | 200 |
| data/seed.js | 200 |
| assets/img-data.js | 200 |
| media/branches.svg | 200 |
| media/repos/01.svg | 200 |
| .nojekyll | 200 |

## 部署说明

- GitHub Pages 只从 gh-pages 分支托管，没有使用 Actions；根目录有 .nojekyll。
- 首次部署提交：9fd4115（main 与 gh-pages 同一提交）。本页是第二次推送，加入了本验证结果。
- 对话里的费率、案例来源、标准编号都没有独立核验；费率与阈值均为建议值。
