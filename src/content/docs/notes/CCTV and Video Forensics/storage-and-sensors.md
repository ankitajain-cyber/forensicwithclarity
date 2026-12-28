---
title: "CCTV storage and image sensors"
description: "Storage media and their capacity, and a comparison of CCD and CMOS sensors."
sidebar:
  order: 8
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

RAID 1 mirrors two drives, while RAID 5 and RAID 6 store parity from which the contents of a failed drive can be rebuilt. RAID is **not a backup**, and it is no substitute for preserving the evidence separately. Drives from an array must be labelled in order, since the array must be reconstructed before it can be read.

Recorders generally use surveillance-grade hard disks, which are built for continuous writing. Some systems also refill gaps left by a network failure from the card in the camera, a feature known as automatic network replenishment (ANR).

## Recording modes

| Mode | What is kept | Effect on the evidence |
|---|---|---|
| **Continuous** | Everything, day and night | The fullest record and the greatest use of space |
| **Scheduled** | Set hours only | Gaps outside the schedule |
| **Motion or event** | Periods in which a trigger occurs | Slow or low-contrast movement may be missed. A buffer before and after the event limits what is kept |
| **Dual stream** | A main stream and a sub-stream | The examiner must establish which was saved and which was exported |

**A gap is not proof of tampering.** The recording mode must be checked first.

## Storage requirement

The space needed depends on the number of cameras, the average bitrate, resolution and frame rate, the compression standard (H.264 or H.265), and whether audio is recorded. It also depends on whether recording is continuous or triggered by motion or events, on the hours recorded each day, and on the retention period.

It can be estimated from the total bitrate:

> **Storage per day (bytes) ≈ total bitrate (bits per second) × 86,400 ÷ 8**

Here 86,400 is the number of seconds in a day, and 8 the number of bits in a byte. Four cameras at 2 Mb/s each produce 8 Mb/s in total, so the requirement is 8,000,000 × 86,400 ÷ 8, or about **86.4 GB per day**, before overhead and variation in bitrate are allowed for.

The same method gives a retention period. Eight cameras at 4 Mb/s, recording all day, need 43.2 GB each per day. For 30 days that is about 10.4 TB, so 12 TB would normally be installed to leave a margin.

### Significance for the investigation

Recorders write in a loop. When the disk is full, the oldest footage is **overwritten** by the newest. Retention of 7 to 30 days is usual, and a small shop may keep less, so relevant recordings must be preserved quickly. Fragments of overwritten footage can sometimes be recovered by carving, but this cannot be relied upon. The original exports should be retained and any missing periods recorded.

## Image sensors

An image sensor converts the light focused by the lens into electrical signals, which are then processed into an image. It is divided into light-sensitive elements called photosites, or pixels. Each builds up a charge in proportion to the light that falls on it. Two designs are in general use.

**In a CCD**, the charges are shifted row by row to a single output, where they are converted to a voltage. **In a CMOS sensor**, each pixel has its own amplifier, and the rows are read in turn on the same chip. CMOS sensors are cheaper, faster and use less power, and they now dominate CCTV.

A sensor measures brightness and not colour. Colour comes from a mosaic of filters, commonly the **Bayer pattern**, in which half the pixels lie under green filters, a quarter under red and a quarter under blue. The two missing values at every pixel are estimated from its neighbours, so fine colour detail is partly calculated.

| | CCD | CMOS |
|---|---|---|
| **Full name** | Charge-coupled device | Complementary metal-oxide-semiconductor |
| **Readout** | Charge is moved across the sensor to a readout circuit | The readout circuit is at or near each pixel |
| **Strengths** | An even image and low read noise | Low power consumption, speed and high integration |
| **Drawbacks** | Some designs use more power and read out more slowly | Some designs show rolling-shutter effects |

Neither is inherently superior. Performance depends on the design and on how recent it is.

### Significance for the examiner

The sensor influences noise in low light, dynamic range, the rendering of movement and the recording of fine detail. A rolling shutter or motion blur can alter the apparent shape or position of a moving object. Judgement should rest on the actual recording and its settings, not on the name of the sensor.

| Effect | Cause | How it can mislead |
|---|---|---|
| **Rolling-shutter skew** | Rows are exposed one after another | A fast vehicle or a pole appears to lean |
| **Vertical smear** | Very bright light on some CCDs | Bright streaks above and below headlights |
| **Noise in the dark** | Too little light for the exposure | Grain is mistaken for texture or a mark |
| **Colour shift** | Filter interpolation and infrared sensitivity | Clothing is described in the wrong colour |

### Linking footage to a camera

No two sensors respond to light in exactly the same way. Minute differences between pixels leave a faint fixed pattern known as **photo-response non-uniformity (PRNU)**. Under suitable conditions it can be compared with reference recordings to test whether a particular camera produced an image. Heavy compression, low resolution and stabilisation weaken the pattern, so in CCTV the comparison is not always possible.
