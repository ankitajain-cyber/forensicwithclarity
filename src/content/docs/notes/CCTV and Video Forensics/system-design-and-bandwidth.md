---
title: "System design and bandwidth"
description: "Planning a system that will yield usable evidence, and the effect of limited bandwidth on a recording."
sidebar:
  order: 11
---

Many systems record day and night and still fail when they are needed. The faces are too small, the clock is wrong, or the footage has gone. A system intended to provide evidence has to be planned around **what the footage must be able to prove**.

## The operational requirement

The purpose of each camera is stated before it is chosen: to detect, to observe, to recognise, to identify, or to read number plates. The type, lens and position follow from this.

| Consideration | Requirement |
|---|---|
| **Placement** | Entrances, exits, counters and corridors, where everyone must pass |
| **Height and angle** | Moderate for faces. About 2.5 to 3 m with a gentle downward angle is often suggested, since a steep view shows only the top of the head |
| **Overlap** | Neighbouring views should meet, so that a person can be followed |
| **Lighting** | Infrared, added light or wide dynamic range (WDR) where a subject stands against a bright window |
| **Detail** | Enough pixels per metre for the stated purpose |
| **Frame rate** | Commonly 12 to 25 frames per second, higher where movement is quick |
| **Storage** | Sufficient for the retention period at the actual bitrate |
| **Network** | Capacity for the total bitrate, with a margin |
| **Time** | All devices synchronised, with the correct time zone |
| **Security** | Locked recorder, individual accounts, updates and audit logs |
| **Power** | UPS and surge protection |
| **Export** | Native export with a player, by trained staff |
| **Law and privacy** | A clear purpose, signs where required, and no view into private areas |

An overview camera and an identification camera are often used together. One shows the whole forecourt and what happened there. The other shows the doorway, and who came through it.

## Bandwidth

Bandwidth is the quantity of data a network can carry in a unit of time, expressed in kilobits, megabits or gigabits per second. Each camera produces a stream with a certain **bitrate**, and the network must carry the sum of them.

### What determines the bitrate

| Factor | Effect |
|---|---|
| Resolution and frame rate | More pixels or more frames need more data |
| Compression | H.265 needs very roughly half the data of H.264 for similar quality. MJPEG needs much more |
| Bitrate mode | Constant bitrate (CBR) stays level. Variable bitrate (VBR) rises with activity |
| The scene | Rain, moving leaves, traffic and noise at night all increase it |
| Extra streams | Sub-streams, audio and remote viewers add to the total |

### A worked example

A site has 32 cameras at 1080p, each producing 4 Mb/s.

1. Total: 32 × 4 = **128 Mb/s**
2. With 20 per cent added for overhead: about **154 Mb/s**
3. A 100 Mb/s link would be overloaded. A gigabit link is required.
4. Storage: 128,000,000 × 86,400 ÷ 8 = about **1.38 TB per day**, or **41.5 TB** for 30 days

The recorder also has a limit on the total it can receive, which may be lower than that of the network.

### Reducing the load

The load can be reduced by efficient compression, a cap on variable bitrate, a sub-stream for live viewing, a lower frame rate in quiet areas, local recording at each site, and analysis within the camera so that only events are sent.

## How limited bandwidth damages evidence

| Problem | What the examiner sees |
|---|---|
| Bitrate set too low | Blocks, smeared faces, unreadable plates |
| Dropped frames | Jerky movement and missing moments |
| Low frame rate | A blow or a throw falls between two frames |
| Congestion | "Video loss" events in the log and gaps in the recording |
| Quality reduced at night | Loss of detail when noise uses up the available data |

**Gaps should not be attributed to tampering until bandwidth and recording settings have been examined.** The logs of the recorder and the switches are the first place to look. The frame rate and any gaps are stated in the report, because a calculation of speed depends on the true interval between frames.
