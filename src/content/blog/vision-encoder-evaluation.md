---
title: "IS-Attack 如何检验视觉编码器的鲁棒性？"
description: "从一张列车进站的照片读懂方法框架，区分特征层计算、图像描述与下游评测。"
pubDate: 2027-01-02T00:36:00+08:00
updatedDate: 2027-01-02T11:16:00+08:00
lang: zh
repoLabel: IS-Attack
repoUrl: https://github.com/chenwudao/IS-Attack
---

## 从列车到船

右侧示例中，模型把原图描述为列车进站。画面经过细微改变后，模型却描述了一艘停在街上的船。这个例子展示了错误的类型。要知道同类错误出现得多频繁，还需要系统评测。

## 怎样读框架图

图的左半部分展示了固定视觉编码器如何提供局部图块与整幅图像的特征。两条分支分别构造参考方向，经过残差反转后进入联合目标。右半部分展示下游模型如何把视觉特征转换为文字。

我在三种开源多模态大模型上比较了六种编码器配置，分别考察图像描述、视觉问答和物体幻觉。这样可以区分遗漏图像细节、答错具体问题和描述不存在的物体。

## 公开代码与演示

[IS-Attack 公开仓库](https://github.com/chenwudao/IS-Attack)包含特征目标和两阶段图像优化器。论文暂未公开。

| 入口 | 可以查看的内容 |
| --- | --- |
| [框架原图](https://github.com/chenwudao/IS-Attack/blob/main/figures/framework.png) | 左侧是方法流程，右侧的图像描述示例来自另一次运行。 |
| [CPU 示例](https://github.com/chenwudao/IS-Attack#quick-start) | 两个示例使用合成输入，无需模型权重或外部数据集。 |
| [评测协议与消融](https://github.com/chenwudao/IS-Attack/blob/main/docs/protocol.md) | 各项对照实验的设置与区别。 |
| [实现验证](https://github.com/chenwudao/IS-Attack#verification) | 在合成数据上检查计算结果。 |

CPU 示例用于核对计算过程，无法复现图中的列车描述，也不能据此推断三个模型在完整评测上的表现。
