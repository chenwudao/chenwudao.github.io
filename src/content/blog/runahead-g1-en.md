---
title: "RunAhead G1 · A MuJoCo course project"
description: "Replay a simulated disturbance and compare finishes, falls and boundary crossings across 500 paired MuJoCo courses."
pubDate: 2027-01-02T00:37:00+08:00
updatedDate: 2027-01-02T11:02:00+08:00
lang: en
repoUrl: https://github.com/chenwudao/RunAhead-G1
repoLabel: Course project · RunAhead G1
---

## Reading the replay

The red arrow shows the direction of the push. Watch how the robot changes its foot placement, then compare the target and measured left-knee angles in the inset. The gap between those traces measures tracking error. Estimating communication latency requires separate timing data.

## Two controllers on the same courses

I tested two controllers on the same 500 simulated courses with varying slopes, disturbances and loads. The V5 baseline finished 227 courses and V15 finished 249. On the 200 courses both controllers completed, their mean speeds were 3.579 and 3.555 m/s, respectively.

V15 finished 22 more courses but ran slightly slower on shared finishes. The paired test fell short of the prespecified 0.01 threshold. On the hardest 150 combined courses, V15 finished just five.

[Paired results](https://github.com/chenwudao/RunAhead-G1/blob/main/Evidence/v15/pairs.csv) · [Momentum and foot placement](https://github.com/chenwudao/RunAhead-G1/blob/main/Evidence/v15/MOMENTUM.md) · [Interactive joint replay in Chinese](/media/joints.html)
