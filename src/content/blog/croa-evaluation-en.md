---
title: "What the 51% average in CROA leaves out"
description: "On the same 100 image pairs, three model scores ranged from 7% to 90%. Here is how I read the two metrics in our results table."
pubDate: 2026-12-25T11:00:00+08:00
updatedDate: 2027-01-02T00:36:00+08:00
lang: en
repoUrl: https://github.com/chenwudao/CROAttack
repoLabel: CROA
---

Suppose a caption mentions a ball. Has it described a child kicking a ball on grass? The answer depends on whether we are measuring word coverage or judging the meaning of the whole caption.

I’m a co-first author of the [CROA manuscript](https://github.com/chenwudao/CROAttack/blob/main/paper_icassp/CROA_ICASSP2027.pdf). With 100 source–target image pairs, we studied how often different multimodal models produced descriptions matching a chosen target. Here is how I read the results.

## Unpacking the mean

The three commercial models averaged **51.0%** targeted attack success. Individually, they scored 90%, 56% and 7%. Each saw the same 100 pairs, so the arithmetic mean gives all three equal weight.

| Group | Individual success rates | Mean |
| :--- | :--- | ---: |
| Commercial | 90%, 56%, 7% | 51.0% |
| Open source | 95%, 85%, 96% | 92.0% |

The first group shows how little the mean can tell us about one particular model. These six models also give us too small a sample to generalize to all commercial or open-source systems.

## What survives in the caption?

Targeted attack success rate (ASR) counts responses judged to match the intended target. Keyword match rate (KMR) measures the share of target keywords recovered. Imagine a target list of “child”, “grass” and “ball”. A caption that mentions only the ball covers a third of the list. A separate judgment determines whether the caption conveys the intended meaning.

For the commercial group, the paper reports 51.0% mean ASR and 41.3% mean KMR. Subtracting these numbers cannot tell us what fraction of captions missed details. The two metrics count different things.

## How I report the comparison

I keep the number of pairs, the model group and the individual scores beside the average. The best comparison method achieved 47.7% and 85.0% mean ASR in the respective groups. On this benchmark the corresponding differences are 3.3 and 7.0 percentage points.

[Public manuscript and results](https://github.com/chenwudao/CROAttack/tree/main/paper_icassp) · [Project overview](https://github.com/chenwudao/CROAttack)
