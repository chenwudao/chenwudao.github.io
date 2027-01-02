---
title: "How the same predictions scored 72.86% and 81.31%"
description: "A walkthrough of participant splits, boundary cases and fold averages in our study of electrotactile perception thresholds."
pubDate: 2026-12-25T10:00:00+08:00
updatedDate: 2027-01-02T00:36:00+08:00
lang: en
repoUrl: https://github.com/chenwudao/Electrotactility
repoLabel: Electrotactility
---

**Co-first authors of the Array paper** · Hongbo Yao and Chuhang Lin

A fingertip has a measured perception threshold of 155 μs. The model assigns it to the high-threshold group. Does that prediction earn a point?

In our [Array paper](https://doi.org/10.1016/j.array.2026.101462), the random forest scored **72.86% under strict classification and 81.31% with a ±15 μs margin** on held-out participants. The predictions were identical. The answer to the question above changed.

## Who is in the test set?

Each of 32 participants contributed measurements from four fingers. I worked on the methods, software, validation and figures. We used body composition, fingertip shape and skin impedance to predict whether the pulse width a person could first perceive fell in the high or low group.

A sample-wise split can put someone’s index finger in training and their middle finger in testing. To ask how the model handles a new person, I look at the participant-wise split. All four fingers stay in the same fold.

| Five-fold mean | Strict | ±15 μs margin |
| :--- | ---: | ---: |
| By finger | 74.25% | 84.37% |
| By participant | 72.86% | 81.31% |

## The fingertip at 155 μs

We used 156 μs as the boundary. A measurement of 155 μs belongs to the low group, so a high prediction is wrong under strict scoring. With a 15 μs margin, either label gets credit for measurements between 141 and 171 μs inclusive. Now the same prediction counts. A high prediction at 130 μs would still be wrong under both rules.

Thirty of the 128 measurements fell in that interval. The 8.45 percentage point difference tells us how much the score depends on boundary cases. The model did not retrain. Neither score tells us the fraction of pulse widths predicted within 15 μs of their measured values.

## Checking Figure 12

From the [reproduction repository](https://github.com/chenwudao/Electrotactility), run these commands in a clean Python 3.11 environment.

```bash
python -m pip install -r requirements.txt
python reproduce.py --task classification
```

Under `results/classification/`, open `paper_fold_mean_plotted_values.csv`. Find the cross-subject rows for `RandomForest` and read `display_percent` at `margin_us` of 0 and 15.

In `metrics.csv` the strict pooled accuracy is 72.65625%, or 93 out of 128 fingers. This calculation gives each finger equal weight. The figure gives each of the five test folds equal weight. Since 32 participants cannot split evenly into five groups, the two values differ slightly.

> When I record a score, I keep the unit of splitting, the scoring rule and the unit of averaging next to it. All three matter here.

[Paper, Figures 11–12](https://doi.org/10.1016/j.array.2026.101462) · [Classification code](https://github.com/chenwudao/Electrotactility/blob/main/reproduction/classification.py) · [Data and code cited in the paper](https://github.com/Yaobo-tech/electrotactile-pt-prediction)
