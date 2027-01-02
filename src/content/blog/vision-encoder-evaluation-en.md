---
title: "How IS-Attack tests vision encoder robustness"
description: "Follow a train image through the framework to see how changes in visual features affect a caption."
pubDate: 2027-01-02T00:36:00+08:00
updatedDate: 2027-01-02T11:16:00+08:00
lang: en
repoLabel: IS-Attack
repoUrl: https://github.com/chenwudao/IS-Attack
---

## From a train to a boat

In the example on the right, the model first describes a train pulling into a station. After a subtle change to the image, it describes a boat parked on the street. The example illustrates one type of error. Estimating how often it occurs requires a broader evaluation.

## Reading the diagram

On the left, a frozen vision encoder supplies patch features and a global image representation. The two branches construct reference directions. Residual inversion supplies the targets for a joint objective. The right side shows how a downstream model turns visual features into text.

I compared six encoder configurations across three open multimodal models. Evaluating captioning, visual question answering and object hallucination separately helps distinguish missed details, incorrect answers and invented objects.

## Code coverage

The [public repository](https://github.com/chenwudao/IS-Attack) contains the feature-level implementation, configuration and CPU checks on synthetic inputs. The full image optimizer, model adapters and end-to-end evaluation pipeline are outside this release.
