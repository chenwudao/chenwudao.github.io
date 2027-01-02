---
title: "How ForeDex reads finger motion from the forearm (Collaboration)"
description: "Trace eight channels of muscle activity to the Linker Hand L20 and compare precision pinches with power grasps across operators."
pubDate: 2027-01-02T11:33:00+08:00
lang: en
repoLabel: ForeDex
repoUrl: https://github.com/chenwudao/ForeDex
---

A joint project with Ziheng Xu.

## Reaching and shaping the hand

A pen and a bottle can sit in the same spot on a table. The wrist may follow much the same path to either one, but the fingers need different contacts. ForeDex uses a tracker to guide the wrist and an eight-channel surface electromyography armband to infer finger motion.

## Following the signal

[![ForeDex signal encoder, pose decoder and retargeting. Open the full diagram](/media/foredex-framework.png)](/media/foredex-framework.png)

1. **Encode muscle activity.** PULSE self-supervised pretraining initializes the encoder. It divides the signal into patches and combines information across channels.
2. **Reconstruct the hand.** A causal decoder uses current and past observations to predict bone directions and reconstruct a hand skeleton in wrist coordinates.
3. **Map the pose to the robot.** A fixed geometric mapping converts the skeleton into joint targets for the Linker Hand L20.

Synchronized glove recordings provide supervision during training. At deployment, new operators use the armband and wrist tracker without wearing a glove or completing a personal calibration session.

## What changes with a new operator?

[![Precision pinches on top and power grasps below](/media/foredex-grasps.png)](/media/foredex-grasps.png)

The pen in the top row requires precise fingertip contact. The bottom row shows the fingers wrapping around objects. The project reports 2,200 hardware trials across 11 tasks with two operators seen during training and eight new operators.

| Grasp | Seen operators | New operators |
| --- | ---: | ---: |
| Precision pinch | 80.4% | 67.5% |
| Power grasp | 80.0% | 65.2% |

For new operators, success rates fell by 12.9 percentage points for pinches and 14.8 points for power grasps. The difference remains important when considering how the system will work for a new user.

[Project repository](https://github.com/chenwudao/ForeDex) · [Data and figure sources](https://github.com/chenwudao/ForeDex/blob/main/SOURCES.md)
