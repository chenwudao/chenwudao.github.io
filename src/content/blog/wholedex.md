---
title: "WholeDex 如何让 G1 越过盒沿再松手？ (合作)"
description: "沿着一次完整的茄子抓放，观察指尖接触、转腕和躯干姿态怎样配合。"
pubDate: 2027-01-02T11:34:00+08:00
lang: zh
repoLabel: WholeDex
repoUrl: https://github.com/chenwudao/WholeDex
---

本项目与 Ziheng Xu 合作完成。

## 抓住之后，难点才开始

桌上的茄子已经被抓起，盒沿还在前方。如果手指提前张开，茄子会掉在盒外。等手腕移到盒子上方，同样的松手动作才是任务的目标。判断一次抓握是否稳定，要先知道机器人正处于哪个阶段。

<div class="grasp-strip"><img src="/media/wholedex-reach.jpg" alt="reach" loading="lazy" /><img src="/media/wholedex-grasp.jpg" alt="grasp" loading="lazy" /><img src="/media/wholedex-carry.jpg" alt="carry" loading="lazy" /><img src="/media/wholedex-place.jpg" alt="place" loading="lazy" /></div>

从左到右依次是接近、抓握、搬运和释放。第三帧尤其值得看，右臂向前伸出，手腕转向，手指仍要维持接触。

## 一段动作如何分给全身和手指

[![WholeDex 框架图，点击查看原图](/media/wholedex-framework.png)](/media/wholedex-framework.png)

从框架图左下角的 G1 推理路径看起。头部相机提供 320 × 180 的画面，策略同时接收语言指令和机器人状态。桌面操作使用 14 个手指角度、14 个手臂角度和 4 个躯干指令。策略一次预测 30 步，每步包含 36 个数值。

动作序列分成同步的两路。全身跟踪器负责手臂与姿态，手指控制器负责抓握。腕部转动时，两路目标要对应同一时刻。客户端会对照实测姿态检查关节目标，并拒绝过期预测。

## 哪些环节还需要验证

图中绿色与橙色区域描述拟议的训练方案。世界模型预测物体运动、手指接触和身体平衡，再利用短时预测误差调整动作头。一个关键问题是，模型能否区分搬运时意外滑落和到达目标后的正常释放。

这段录像只展示一次连续的真机操作。要比较训练方案的效果，还需在相同初始条件下统计放置成功、掉落、碰撞盒沿与足部滑移。

[下载演示和框架图](https://github.com/chenwudao/WholeDex) · [素材来源](https://github.com/chenwudao/WholeDex/blob/main/SOURCES.md)
