---
title: "WholeDex and the moment a G1 should let go (Collaboration)"
description: "Follow a single eggplant transfer through the reach, wrist turn and release, then trace the two control streams behind it."
pubDate: 2027-01-02T11:34:00+08:00
lang: en
repoLabel: WholeDex
repoUrl: https://github.com/chenwudao/WholeDex
---

A joint project with Ziheng Xu.

## When a good release looks like a slip

Imagine the eggplant moving away from the palm. Halfway to the box, that motion signals a failed grasp. Once the hand clears the rim, the same motion completes the task. Timing changes how we should interpret contact.

<div class="grasp-strip"><img src="/media/wholedex-reach.jpg" alt="reach" loading="lazy" /><img src="/media/wholedex-grasp.jpg" alt="grasp" loading="lazy" /><img src="/media/wholedex-carry.jpg" alt="carry" loading="lazy" /><img src="/media/wholedex-place.jpg" alt="place" loading="lazy" /></div>

From left to right, the G1 reaches, grasps, carries and releases. In the third frame, the wrist turns as the arm extends. The fingers still have to keep the eggplant steady.

## One action sequence, two controllers

[![WholeDex architecture. Open the full diagram](/media/wholedex-framework.png)](/media/wholedex-framework.png)

Start with the inference path at the bottom left. The tabletop policy takes a 320 × 180 head-camera image, language and robot state. The state includes 14 finger angles, 14 arm angles and four torso commands. Each prediction spans 30 steps with 36 values per step.

A whole-body tracker follows the arm and posture references. A finger controller follows the hand targets. Both streams need to agree on the timing of the wrist turn. The client checks the joint targets against the measured pose and rejects stale predictions.

## What remains to be tested

The green and orange sections show a proposed training loop. A world model predicts object motion, hand contact and balance. Short predictions would guide updates to the action head. A key test is whether the model can distinguish a slip during transport from an intentional release.

The recording shows one continuous hardware trial. A controlled comparison would require matched starting poses and counts of successful placements, drops, rim collisions and foot drift.

[Download the demo and diagram](https://github.com/chenwudao/WholeDex) · [Media sources](https://github.com/chenwudao/WholeDex/blob/main/SOURCES.md)
