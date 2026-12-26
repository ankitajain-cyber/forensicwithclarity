---
title: "Video enhancement and forensic tools"
description: "Techniques for clarifying footage, the risks each carries, and the tools in common use."
sidebar:
  order: 8
---

Video enhancement makes information **already present in the recording** easier to see. It must not introduce misleading detail, and it cannot reliably recover detail that was never recorded.

## Techniques

| Technique | Purpose | Risk |
|---|---|---|
| **Brightness adjustment** | Reveals dark areas | Excess destroys detail |
| **Contrast adjustment** | Separates an object from its background | |
| **Noise reduction** | Reduces random variation | Strong filtering removes fine detail |
| **Sharpening** | Emphasises edges | Can create apparent detail that is not real |
| **Frame extraction** | Isolates one frame for close study | |
| **Stabilisation** | Reduces the effect of camera shake | May crop or alter the frame |
| **Histogram equalisation** | Redistributes intensities to improve contrast | Can amplify noise |
| **Deinterlacing** | Reduces artefacts in interlaced recordings | |

## Tools

| Tool | Application |
|---|---|
| **Amped FIVE** | Forensic enhancement, frame analysis, measurement and documentation |
| **FFmpeg** | Decoding, frame extraction, processing and conversion |
| **FFprobe** | Reports duration, codec, resolution, frame rate and other properties |
| **OpenCV** | Image processing, filtering and computer vision |
| **VLC** | Preliminary viewing of supported formats |
| **DVR and NVR players** | Native recordings that need the manufacturer's software |
| **Hashing and imaging tools** | Verification of integrity and acquisition of media |

## Principles of practice

1. Preserve the original.
2. Work on a verified copy.
3. Record the software, version and settings used.
4. Compare the result with the original.
5. State the limitations candidly in the report.

## Illustrative case: an unclear number plate

*Hypothetical.* A vehicle leaves the scene of a collision and its number plate cannot be read in the footage.

The original is preserved, and the frames immediately before and after the best view are examined. Brightness and contrast are adjusted, and noise reduction is applied with restraint. The video is stabilised if it shakes. Views from other cameras are compared, and every stage of processing is documented.

If the plate still cannot be read reliably, the report says so.
