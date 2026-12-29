# 来源与使用授权

本题为按网页制作流程独立设计的模拟委托。人物与车站均属虚构。制作过程中使用 OpenAI Codex（GPT-6）辅助构思、写作、编程、调试和整理证据。没有使用外部参考图、第三方代码包、音视频、实际客户档案或真实乘客数据。

|交付路径|形成方式|
|---|---|
|brief.md、rubric.md、README.md、UNIQUE.md、SOURCES.md|为本题撰写的委托、验收与说明|
|input/story.json、input/graph.md|原创中文场景、合成物品、规则与线路图|
|input/ticket.svg、input/wire.svg|用基础几何和文字构成的可编辑票据|
|reference/index.html、style.css、engine.js、app.js、coast.js|原生网页、状态转移、绘制逻辑与响应式布局，海面和车站用代码绘制|
|reference/data.js、build.cjs|输入的离线副本及自制生成器|
|tests/check.cjs、tests/validate.cjs|自制校验器及回放用例，只用 Node 内置模块|
|evidence/ 内的 PNG 和 results.txt|实际运行本题网页的截图和复测输出|
|SHA256SUMS|按交付文件计算的校验值|

交付方就上述材料中其有权许可的全部内容，授予接收方全球、永久、非独占、免版税的使用许可，涵盖复制、存储、分发、公开展示、商业使用、改写、加工、合成、创建衍生作品、纳入数据集、AI 模型训练和评测，以及为这些用途向合作方转授权。无需单独付费或署名。许可不主张对不受保护的部分享有排他权。浏览器、系统字体、Node 和用于截屏的自动化工具仅作运行环境，未随包分发。
