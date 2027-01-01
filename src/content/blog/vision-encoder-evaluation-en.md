---
title: "What kinds of visual errors can one picture reveal?"
description: "Use a gripper illustration to distinguish captioning, visual question answering and object hallucination."
pubDate: 2027-01-02T00:36:00+08:00
lang: en
repoLabel: IS-Attack
---

## Three judgments in one sentence

Suppose the caption reads, “A gripper reaches for a tangerine on a plate.” It gets the fruit and its count right, yet adds a plate. A question about the number of fruits alone would miss that error.

## Why separate the tasks?

In my IS-Attack study of vision encoder robustness, I compared six encoder configurations across three open multimodal models. Perturbing visual features can affect a caption, an answer about one detail and a claim about an absent object differently. Scoring the tasks separately helps distinguish omissions from invented details.

The illustration comes from this site’s homepage and explains the evaluation questions. The manuscript and code are not public.
