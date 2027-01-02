---
title: "课程项目 · RunAhead G1 受到侧推后，还能跑完全程吗？"
description: "回放 MuJoCo 中的恢复动作，对照同一批 500 条赛道上的完赛、跌倒与出界记录。"
pubDate: 2027-01-02T00:37:00+08:00
updatedDate: 2027-01-02T11:02:00+08:00
lang: zh
repoUrl: https://github.com/chenwudao/RunAhead-G1
repoLabel: 课程项目 · RunAhead G1
---

## 读懂回放

红色箭头标出侧推方向。看机器人如何调整落脚点，再看右上角左膝的目标角与反馈角。两条曲线相差多少反映关节跟踪误差，不能直接用来衡量通信延迟。

## 同一条赛道，两次运行

我给两个控制器安排了相同的 500 条仿真赛道，改变坡度、侧推和负载。基线 V5 完赛 227 条，V15 完赛 249 条。两者都跑完的 200 条赛道上，V5 和 V15 的平均速度分别为 3.579 和 3.555 米每秒。

V15 多完成了 22 条赛道，但共同完赛时稍慢，配对检验也没有达到预设的 0.01 门槛。最难的 150 条复合赛道里，V15 只跑完了 5 条。

[500 条配对成绩](https://github.com/chenwudao/RunAhead-G1/blob/main/Evidence/v15/pairs.csv) · [动量与落脚分析](https://github.com/chenwudao/RunAhead-G1/blob/main/Evidence/v15/MOMENTUM.md) · [交互关节回放](/media/joints.html)
