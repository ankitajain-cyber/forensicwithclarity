---
title: "CCTV storage and image sensors"
description: "Where footage is stored, how to estimate storage, and CCD compared with CMOS."
sidebar:
  order: 4
---

## Storage

| Type | Key point |
|---|---|
| **HDD (hard disk)** | High capacity at low cost. Common in recorders. Has moving parts that wear |
| **SSD** | Flash memory with no moving parts. Cost and compatibility matter |
| **SD or microSD** | Local or backup recording inside a camera |
| **NAS or server** | Shared central storage. Depends on the network, permissions and redundancy |
| **Cloud** | Held by a provider. Access, retention rules and export records matter |
| **RAID** | Combines drives for speed, fault tolerance or both |

**RAID is not a backup**, and it does not replace preserving the evidence separately.

### What affects the space needed

- Number of cameras
- Average bitrate, resolution and frame rate
- Compression (H.264 or H.265)
- Audio
- Continuous recording, or only on motion or events
- Hours recorded each day, and how long footage is kept

### Estimating it

> **Storage per day (bytes) ≈ total bitrate (bits per second) × 86,400 ÷ 8**

There are 86,400 seconds in a day, and 8 bits in a byte.

**Example:** 4 cameras at 2 Mb/s each make 8 Mb/s in total. 8,000,000 × 86,400 ÷ 8 = about **86.4 GB per day**, before overhead and changes in bitrate.

### Forensic points

- Recorders often **overwrite** old footage, so preserve what is relevant quickly.
- Keep the original exports.
- Record any missing periods.

## Image sensors

An image sensor turns the light focused by the lens into electrical signals, which are processed into an image.

| | CCD | CMOS |
|---|---|---|
| **Full name** | Charge-coupled device | Complementary metal-oxide-semiconductor |
| **Readout** | Charge moves across the sensor to a readout circuit | Readout circuit is at or near each pixel |
| **Known for** | Even image and low read noise | Low power, speed and high integration |
| **Drawback** | Some designs use more power and read out more slowly | Some designs show rolling-shutter effects |

Neither is always better. Performance depends on the design and how recent it is.

### Forensic points

- The sensor affects noise in low light, dynamic range, movement and fine detail.
- A rolling shutter or motion blur can change the apparent shape or position of a moving object.
- Judge the actual recording and settings, not the sensor's name.

## Quick revision

- **CCD:** charge is carried across the chip.
- **CMOS:** the circuit is at each pixel.
