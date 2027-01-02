---
title: "同一批预测，为什么会有 72.86% 和 81.31% 两个准确率？"
description: "从 32 位受试者的 128 条手指记录出发，复核电触觉感知阈值论文中的两种评分，以及五折平均与汇总统计的差别。"
pubDate: 2026-12-25T10:00:00+08:00
updatedDate: 2027-01-02T00:36:00+08:00
lang: zh
repoUrl: https://github.com/chenwudao/Electrotactility
repoLabel: Electrotactility
---

**《Array》论文共同第一作者** · Hongbo Yao、Chuhang Lin

如果一根手指的实测感知阈值是 155 μs，模型却把它分到高阈值组，这次预测算对吗？

我在参与电触觉感知阈值预测时，碰到的一个问题就是怎样评价这种临界样本。在我们的 [Array 论文](https://doi.org/10.1016/j.array.2026.101462)中，跨受试者的随机森林结果有两个常被放在一起的数字。**72.86% 是严格分类准确率，81.31% 是给临界样本留出 ±15 μs 容差后的得分。** 两者来自同一批预测。

## 先看测试集里有没有熟人

我们有 32 位受试者，每人提供 4 条手指记录。我参与了算法设计、软件实现、验证和结果可视化。模型使用身体成分、指尖形态和皮肤阻抗等特征，预测人刚能感觉到电脉冲时对应的脉宽属于高组还是低组。

按手指随机划分时，同一人的食指可能在训练集，中指却在测试集。若想知道模型面对新用户表现如何，我更关心跨受试者划分。它将同一个人的四条记录放在一起，整个人留出测试。

| 五折平均 | 严格判定 | ±15 μs 容差 |
| :--- | ---: | ---: |
| 按手指划分 | 74.25% | 84.37% |
| 按受试者划分 | 72.86% | 81.31% |

## 回到 155 μs 的例子

实验用 156 μs 区分高低两组。在严格判定下，155 μs 属于低组，预测为高组就算错。容差为 15 μs 时，实测值落在 141 到 171 μs 之间的记录，两种预测都计分。这条记录于是得了分。换成实测 130 μs 的手指，同样预测为高组，两种规则下都算错。

128 条记录中有 30 条落在这个区间。因此，8.45 个百分点的差异反映了评分规则的影响。模型没有重新训练，也不能据此推断预测脉宽的误差小于 15 μs。

## 从代码核对论文图 12

在[复现仓库](https://github.com/chenwudao/Electrotactility)根目录，用 Python 3.11 的独立环境运行以下命令。

```bash
python -m pip install -r requirements.txt
python reproduce.py --task classification
```

进入 `results/classification/`，打开 `paper_fold_mean_plotted_values.csv`，选取 `RandomForest` 的跨受试者行。对比 `margin_us` 为 0 和 15 时的 `display_percent`。

如果先打开 `metrics.csv`，你会看到严格得分是 72.65625%，也就是 93 ÷ 128。这里每条手指记录权重相同。论文图中先在每折里算准确率，再把五折等权平均。32 个人分到五折里，人数无法完全相同，两种算法自然会得到略有差别的数值。

> 我复核这张图时会把三件事写在同一行。按谁划分测试集，边界附近如何判分，最后按样本还是按折平均。只抄一个百分数，会丢掉决定它含义的三个条件。

[论文图 11–12](https://doi.org/10.1016/j.array.2026.101462) · [分类实现](https://github.com/chenwudao/Electrotactility/blob/main/reproduction/classification.py) · [论文所列数据与代码](https://github.com/Yaobo-tech/electrotactile-pt-prediction)
