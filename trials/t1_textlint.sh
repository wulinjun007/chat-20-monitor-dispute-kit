#!/usr/bin/env bash
# t1：textlint + textlint-rule-prh 用自定义词典检查对话里的「标准商品介绍模板」。运行：bash trials/t1_textlint.sh
cd "$(dirname "$0")"; npx textlint --format json dialog_template.txt > out/textlint.json; node -e 'const r=require("./out/textlint.json");const m=r[0].messages.map(x=>({line:x.line,col:x.column,msg:x.message}));require("fs").writeFileSync("t1_result.json",JSON.stringify({textlint:"14.8.4",hits:m},null,1));m.forEach(x=>console.log(x.line+":"+x.col,x.msg.split("\n")[0]))'
