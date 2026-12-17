// t3：用 survey-core（SurveyJS）在 Node 里把「商品状态披露表」做成必填表单，检查缺项。运行：node trials/t3_survey.mjs
import { createRequire } from "node:module"; import fs from "node:fs";
const require = createRequire(import.meta.url); const { Model } = require("survey-core");
const json = { elements: [
 { type:"text", name:"model", title:"品牌/型号", isRequired:true },
 { type:"text", name:"spec", title:"尺寸/分辨率/刷新率", isRequired:true },
 { type:"dropdown", name:"panel", title:"面板类型", choices:["IPS","VA","TN","OLED","不确定"], isRequired:true },
 { type:"radiogroup", name:"repair", title:"维修史", choices:["无","换屏","修板","其他"], isRequired:true },
 { type:"checkbox", name:"colors", title:"已做纯色测试", choices:["黑","白","红","绿","蓝"], isRequired:true, validators:[{ type:"answercount", minCount:2 }] },
 { type:"text", name:"pixels", title:"坏点/亮点（位置、颜色、数量）", isRequired:true },
 { type:"checkbox", name:"ports", title:"已实测接口", choices:["HDMI","DP","USB-C","音频"], isRequired:true },
 { type:"checkbox", name:"acc", title:"配件", choices:["电源线","DP线","HDMI线","原装支架","原盒"] , isRequired:true },
]};
const cases = {
  "只填了型号和尺寸": { model:"示例型号", spec:"27寸 2K 144Hz" },
  "纯色只测了白": { model:"示例型号", spec:"27寸 2K 144Hz", panel:"IPS", repair:"无", colors:["白"], pixels:"无", ports:["DP"], acc:["电源线"] },
  "全部填齐": { model:"示例型号", spec:"27寸 2K 144Hz", panel:"IPS", repair:"无", colors:["黑","白","红","绿","蓝"], pixels:"本次观察未发现", ports:["HDMI","DP"], acc:["电源线","DP线"] },
};
const out = {};
for (const [k, data] of Object.entries(cases)) {
  const m = new Model(json); m.data = data; const ok = m.validate(true);
  out[k] = { ok, missing: m.getAllQuestions().filter(q => q.hasErrors(true)).map(q => q.title + "：" + q.errors.map(e => e.getText()).join("/")) };
}
fs.writeFileSync(new URL("./t3_result.json", import.meta.url), JSON.stringify({ survey_core: JSON.parse(fs.readFileSync(new URL("./node_modules/survey-core/package.json", import.meta.url),"utf8")).version, out }, null, 1));
console.log(JSON.stringify(out, null, 1));
