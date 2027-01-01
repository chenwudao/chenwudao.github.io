---
title: "TacBound 如何抓起一颗生鸡蛋"
description: "从两台相机观察抓取和放置，了解视觉估计和指尖反馈各在什么时候起作用。"
pubDate: 2027-01-02T00:38:00+08:00
lang: zh
repoUrl: https://github.com/chenwudao/Tacbound
repoLabel: TacBound
---

**TacBound: Uncertainty-Aware Visuotactile Supervision for Fragile Manipulation with Frozen VLAs**

第一作者 · 研究论文

## 接触之前

夹爪靠近鸡蛋时，指尖还没有接触物体。视觉信息先给出两个参考值，一个估计拿稳物体需要多大的力，另一个描述物体可能发生的形变。实验使用 Franka Research 3、Franka Hand、两台 RGB 相机和右侧指尖触觉传感器。

## 离开桌面之后

可以在鸡蛋刚离开桌面时暂停视频。左侧画面更容易看清机械臂的运动，右侧更适合观察鸡蛋相对夹爪的位置。两侧都是相机画面，握力还需要看传感器记录。

搬运中，控制器根据指尖反馈更新握持需求，形变参考值保持不变。执行时，底层视觉语言动作策略的参数保持冻结。

## 怎样读这段录像

这段录像展示一次成功放置。公开的 [50 段演示](https://github.com/chenwudao/Tacbound/blob/main/demos/README.md)也收录了失败案例。它们用于比较动作过程。汇总成功率应查阅[结果表](https://github.com/chenwudao/Tacbound/blob/main/results/paper_totals.csv)，部分原始试次与统计结果还无法逐一对应，详见[证据范围与局限](https://github.com/chenwudao/Tacbound/blob/main/docs/SCOPE.md)。

[中文代码说明](https://github.com/chenwudao/Tacbound/blob/main/README.zh-CN.md) · [离线复核步骤](https://github.com/chenwudao/Tacbound/blob/main/REPRODUCE.zh-CN.md)
