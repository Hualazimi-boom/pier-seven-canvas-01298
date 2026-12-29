# 第七码头的夜车

Visual Coding 01298 · 一道中等难度文字冒险网页游戏题，附可运行的参考答案。面向参观者的短篇故事从失物柜里一张没寄出的回执开始。

![车站初始画面](evidence/station.png)

## 启动与分发

将整个 ZIP 解压到空目录，保留目录相对位置。断网直接用 Edge 或 Chrome 打开 [reference/index.html](reference/index.html)。无需构建、安装或本地服务。只发题时仅复制 [brief.md](brief.md) 与 [input](input/) 两项，勿发本说明或其余文件。

|核查项目|入口|
|---|---|
|两轮委托、交互限制|[题面](brief.md)|
|12 张卡、道具、分支与票据|[场景数据](input/story.json) · [分支图](input/graph.md) · [车票](input/ticket.svg) · [电报](input/wire.svg)|
|参考实现|[状态规则](reference/engine.js) · [界面](reference/app.js) · [插画](reference/coast.js) · [样式](reference/style.css)|
|逐项是非评分|[验收表](rubric.md) · [可复测用例](tests/check.cjs)|
|来源和差异|[使用授权](SOURCES.md) · [独立性](UNIQUE.md)|

## 不读源码的验收路线

1. 空背包、日志空、七号站台。试开柜及发报都无效。直接上车得到滞留。重新开始。
2. 检票 → 开柜 → 回站台 → 存档 A。此时票戳、柜钥匙、地址各一，待发电报。值班日志为检票、开柜。
3. 发报，试着再发一次。只有一条发报，显示电报回执。上车进入重逢，日志恰为检票、开柜、发报、上车。
4. 读档 A。确认回到步骤 2 的原状，发报恢复可用。直接上车进入独行，日志恰为检票、开柜、上车。读 A 可以再走另一条线。
5. 重新开始时 A 一并消失。检票后直接上车也能独行。另可绕行栈桥、候车厅、电报室，位置变化不计入日志。

[窄屏长电报](evidence/telegram.png) · [重逢终幕](evidence/reunion.png) · [实测记录](evidence/results.txt)

## 重建与校验

仅更新数据或运行测试时需要 Node.js 22+，无依赖包。在解压根目录执行以下命令。

```sh
node tests/validate.cjs
node build.cjs
node --test tests/check.cjs
```

第一步检查输入引用，可在末尾追加副本路径进行反例检查。第二步把 input/story.json 原样序列化为 reference/data.js，保留原有字段和 ID。两份 SVG 直接从 input 读取。测试对照源表与实际载入数据，遍历真实状态函数并在首个不符处输出断言差异。每个可达状态的日志长度由三项单次事件和是否已经上车唯一决定。测试另在临时副本注入坏边并检查退出码，不改原件。

SHA256SUMS 列出原版各交付文件的 SHA-256，不含清单自身。改写输入或重建后应另行记录版本与哈希。
