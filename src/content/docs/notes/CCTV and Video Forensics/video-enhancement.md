---
title: "Video enhancement and forensic tools"
description: "Techniques that make footage clearer, their risks, and the tools used."
sidebar:
  order: 8
---

Video enhancement makes information **already in the recording** easier to see. It must not create misleading details, and it cannot reliably recover details that were never recorded.

## Techniques

| Technique | Purpose | Caution |
|---|---|---|
| **Brightness** | Makes dark areas visible | Too much loses detail |
| **Contrast** | Separates an object from its background | |
| **Noise reduction** | Reduces random variation | Strong filtering removes fine detail |
| **Sharpening** | Emphasises edges | Can create detail that looks real but is not |
| **Frame extraction** | Isolates one frame for close study | |
| **Stabilisation** | Reduces camera shake | May crop or alter the frame |
| **Histogram equalisation** | Spreads out intensities to improve contrast | Can make noise stronger |
| **Deinterlacing** | Reduces artefacts in interlaced recordings | |

## Tools

| Tool | Use |
|---|---|
| **Amped FIVE** | Forensic enhancement, frame analysis, measurement and documentation |
| **FFmpeg** | Decoding, frame extraction, processing and conversion |
| **FFprobe** | Shows duration, codec, resolution, frame rate and other properties |
| **OpenCV** | Image processing, filtering and computer vision |
| **VLC** | First look at supported formats |
| **DVR and NVR players** | Native recordings that need the manufacturer's software |
| **Hashing and imaging tools** | Checking integrity and acquiring media |

## Good practice

1. Preserve the original.
2. Work on a verified copy.
3. Record the software, version and settings used.
4. Compare the result with the original.
5. Report the limitations honestly.

## Example: hit-and-run with an unclear number plate

This is a made-up example.

1. Preserve the original.
2. Look at the frames just before and after.
3. Try brightness and contrast, and careful noise reduction. Stabilise the video if it shakes.
4. Compare views from other cameras.
5. Document all processing.
6. If the plate still cannot be read reliably, say so.
