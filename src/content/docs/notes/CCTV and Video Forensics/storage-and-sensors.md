---
title: "CCTV storage and image sensors"
description: "Storage media and their capacity, and a comparison of CCD and CMOS sensors."
sidebar:
  order: 4
---

## Storage media

| Medium | Characteristics |
|---|---|
| **Hard disk (HDD)** | High capacity at low cost, and common in recorders. Its moving parts wear |
| **Solid-state drive (SSD)** | Flash memory without moving parts. Cost and compatibility must be considered |
| **SD or microSD card** | Local or backup recording within a camera |
| **NAS or server** | Shared central storage, dependent on the network, permissions and redundancy |
| **Cloud** | Held by a provider, so access, retention rules and export records become important |
| **RAID** | Combines several drives for speed, fault tolerance or both |

RAID is **not a backup**, and it is no substitute for preserving the evidence separately.

## Storage requirement

The space needed depends on the number of cameras, the average bitrate, resolution and frame rate, the compression standard (H.264 or H.265), and whether audio is recorded. It also depends on whether recording is continuous or triggered by motion or events, on the hours recorded each day, and on the retention period.

It can be estimated from the total bitrate:

> **Storage per day (bytes) ≈ total bitrate (bits per second) × 86,400 ÷ 8**

Here 86,400 is the number of seconds in a day, and 8 the number of bits in a byte. Four cameras at 2 Mb/s each produce 8 Mb/s in total, so the requirement is 8,000,000 × 86,400 ÷ 8, or about **86.4 GB per day**, before overhead and variation in bitrate are allowed for.

### Significance for the investigation

Recorders often **overwrite** old footage, so relevant recordings must be preserved quickly. The original exports should be retained and any missing periods recorded.

## Image sensors

An image sensor converts the light focused by the lens into electrical signals, which are then processed into an image. Two designs are in general use.

| | CCD | CMOS |
|---|---|---|
| **Full name** | Charge-coupled device | Complementary metal-oxide-semiconductor |
| **Readout** | Charge is moved across the sensor to a readout circuit | The readout circuit is at or near each pixel |
| **Strengths** | An even image and low read noise | Low power consumption, speed and high integration |
| **Drawbacks** | Some designs use more power and read out more slowly | Some designs show rolling-shutter effects |

Neither is inherently superior. Performance depends on the design and on how recent it is.

### Significance for the examiner

The sensor influences noise in low light, dynamic range, the rendering of movement and the recording of fine detail. A rolling shutter or motion blur can alter the apparent shape or position of a moving object. Judgement should rest on the actual recording and its settings, not on the name of the sensor.
