---
title: "How TacBound picks up a raw egg"
description: "Watch the same grasp from two cameras and see when vision and fingertip feedback inform grip control."
pubDate: 2027-01-02T00:38:00+08:00
lang: en
repoUrl: https://github.com/chenwudao/Tacbound
repoLabel: TacBound
---

**TacBound: Uncertainty-Aware Visuotactile Supervision for Fragile Manipulation with Frozen VLAs**

First Author · Research Manuscript

## Before contact

As the gripper approaches the egg, the fingertips have yet to touch the shell. Vision supplies two initial estimates, one for the force needed to hold the egg and one for deformation. The setup uses a Franka Research 3, a Franka Hand, two RGB cameras and a tactile sensor on the right fingertip.

## After lift-off

Pause just as the egg leaves the table. The left view shows the arm trajectory. The right view makes it easier to see the egg relative to the fingers. Both views come from cameras. Measuring force requires a separate sensor trace.

During transport, the controller revises the holding demand using fingertip feedback. The deformation reference stays fixed, and the underlying vision-language-action policy stays frozen.

## What the clip tells us

This clip shows one successful placement. The [50 demonstrations](https://github.com/chenwudao/Tacbound/blob/main/demos/README.md) include failures as well. They illustrate how the motions differ. For aggregate rates, see the [results table](https://github.com/chenwudao/Tacbound/blob/main/results/paper_totals.csv). Some recordings cannot be matched to individual scored trials. The [evidence notes](https://github.com/chenwudao/Tacbound/blob/main/docs/SCOPE.md) explain those limits.

[Code](https://github.com/chenwudao/Tacbound) · [Offline checks](https://github.com/chenwudao/Tacbound/blob/main/REPRODUCE.md)
