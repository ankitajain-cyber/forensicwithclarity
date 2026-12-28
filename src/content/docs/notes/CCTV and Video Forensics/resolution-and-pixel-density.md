---
title: "Resolution and pixel density"
description: "HD formats, HD over coaxial cable, and the calculation that shows whether a camera could have identified a person."
sidebar:
  order: 5
---

Resolution is the number of pixels in the whole picture. Evidence depends on a different figure: the number of pixels that fall on the **person or object of interest**.

## Common resolutions

| Name | Pixels | Approximate megapixels |
|---|---|---|
| D1, older analogue | 720 × 576 | 0.4 |
| HD, 720p | 1280 × 720 | 1 |
| Full HD, 1080p | 1920 × 1080 | 2 |
| 4 MP | 2560 × 1440 | 4 |
| 5 MP | 2592 × 1944 | 5 |
| 4K | 3840 × 2160 | 8 |

A high-definition (HD) camera records at 720p or above.

## HD over coaxial cable

Many buildings already have coaxial cable, and replacing it is expensive. Three technologies carry HD video as an analogue signal over the same cable: **AHD**, **HD-TVI** and **HD-CVI**.

| | HD over coaxial cable | HD IP camera |
|---|---|---|
| **Cable** | RG-59 with power, or Siamese | Cat5e or Cat6, often with PoE |
| **Signal** | Analogue, not compressed by the camera | Digital, compressed in the camera |
| **Recorder** | A compatible DVR or hybrid recorder | NVR or VMS |
| **Delay** | Very small | Small |
| **Analytics** | Usually limited | Often in the camera |
| **Suited to** | Upgrading an old system | New installations |

## Pixel density

> **Pixel density (pixels per metre) = horizontal resolution ÷ width of the scene in metres**

A 1080p camera covering a gate 10 m wide gives 1920 ÷ 10 = **192 pixels per metre**. The same camera covering a car park 40 m wide gives **48 pixels per metre**. The camera has not changed, but the second view cannot be expected to show who a stranger is.

The width must be measured at the distance at which the person stood, since the view widens with distance.

## The DORI levels

The international guideline IEC 62676-4 of 2014 related pixel density to four tasks, known by their initials as DORI.

| Level | What the picture allows | Pixels per metre |
|---|---|---|
| **Detection** | A person or vehicle can be seen to be present | 25 |
| **Observation** | Some characteristic details and activity can be seen | 62 |
| **Recognition** | A viewer can tell, with high certainty, whether this is someone seen before | 125 |
| **Identification** | A person can be identified beyond reasonable doubt | 250 |

To identify faces across a doorway 4 m wide, 4 × 250 = **1000 pixels** are needed across the picture, so a 1080p camera is sufficient in principle.

A second edition of the standard appeared in **2025**. Trade reports state that it replaces the four levels with a longer scale and asks for a higher density before a person is identified. DORI is still the scheme found in most textbooks and product sheets, but a current report should state which edition is used.

The figures are guides for planning a system. They assume good light, focus and compression. Reaching 250 pixels per metre does not prove an identification, and falling short of it does not make footage worthless.

## Why high resolution may still fail

| Cause | Effect |
|---|---|
| **Strong compression** | Blocks and smearing, especially in faces |
| **Low frame rate** | A quick action falls between two frames |
| **Slow shutter** | Movement is blurred |
| **Poor light, focus or a dirty lens** | Detail is lost before it is recorded |
| **Recording of the sub-stream** | Only the small version was saved |

## What to report

1. The resolution, frame rate and bitrate **of the recording**, not those advertised for the camera.
2. The pixel density at the position of the subject, where it can be calculated.
3. Whether the file is a native export or a conversion.

Enlarging a picture increases the number of pixels, not the amount of information in it.

## References checked

- IEC: [IEC 62676-4:2025, preview of the second edition](https://webstore.ansi.org/preview-pages/IEC/preview_iec62676-4%7Bed2.0%7Den.pdf)
- SourceSecurity: [Report on the change from DORI](https://www.sourcesecurity.com/news/hikvision-aligns-oodpcvs-modern-security-co-3425-ga.1768487958.html), a trade source that gives the former and new figures
