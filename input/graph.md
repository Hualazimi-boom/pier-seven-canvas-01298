# 港岛线路表

场景 ID 和选项顺序以 story.json 为准。12 张场景卡包含 9 个途中地点和 3 个终幕。物品表为 items，地点内的 choices 引用 actions。

- pier 可进 hall 或 shore，shore 可进 hall，hall 通向 gate、box、wire。所有途中地点都可以回到 pier。
- stamp 盖票戳后到 stamped。unlock 需要票戳，取得柜钥匙与地址后到 opened。send 需要柜钥匙和地址，置发报位后到 sent。三者每次开局各限一次。
- board 从上到下取 routes 中第一条相符的规则，已发报去 together，已检票去 alone，其余去 stranded。上车后不能再发报。
- once 是成功后置为真的事件位。gain 是新增物品。无 once 且无 routes 的动作只是移动。仅成功操作中的检票、开柜、发报、上车记事。
