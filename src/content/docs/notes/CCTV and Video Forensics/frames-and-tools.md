---
title: "Frame extraction and forensic tools"
description: "The structure of compressed video, the extraction of still images, and the selection and validation of software."
sidebar:
  order: 16
---

A court often sees a CCTV recording as one printed still. That still may carry great weight, so the way in which it was obtained has to be exact and repeatable.

## Frames and compression

A **frame** is one still picture in a video. At 25 frames per second, one second of video contains 25 of them. To save space, codecs such as H.264 and H.265 do not store each one in full.

| Frame | What is stored |
|---|---|
| **I-frame** (intra-coded) | A complete picture, independent of any other |
| **P-frame** (predicted) | Changes from earlier frames |
| **B-frame** (bi-directional) | Changes from frames before and after it |

A sequence that begins with an I-frame, together with the frames that depend on it, is a **group of pictures (GOP)**. A long GOP saves space. It also means that most of the pictures on the screen are partly predicted, and that an error in one frame affects those that depend on it.

This matters in two ways. An I-frame is often the clearest in its group. And a mark that appears in a P- or B-frame but not in its neighbours may be a product of compression.

## Procedure for extraction

1. Verify the hash of the working copy.
2. Open the native file in software that decodes it correctly.
3. Find the period of interest and advance **one frame at a time**.
4. Select the clearest frames and note the type of each.
5. Save them as **PNG or TIFF** at the original resolution. JPEG compresses the picture again.
6. Record the frame number, displayed time, corrected time, camera and hash of the source.
7. Keep any enhanced version beside the original, with a record of the processing.
8. Hash the extracted images and enter them in the custody record.

## Precautions

**Shape.** Some recordings use pixels that are not square. A D1 picture of 720 × 576 pixels is meant to be displayed at a ratio of 4:3. If this is ignored, people appear too wide or too narrow.

**Interlacing.** Older analogue video builds each frame from two fields recorded at slightly different moments. A moving person shows a comb-like edge, and the fields may have to be separated.

**Selection.** One frame may mislead. Blur can make a phone look like a weapon, and a raised arm may be a greeting or a blow. Neighbouring frames must be examined, and those that weaken a conclusion are to be shown as well as those that support it.

**Measurement.** Height and speed can be estimated only where the scene has been calibrated and the interval between frames is known. The result should be given with its uncertainty.

## Methods of extraction

| Method | Comment |
|---|---|
| Forensic video software | Accurate to the frame, handles many proprietary formats and records the processing |
| FFmpeg | Accurate and repeatable. The exact command can be kept in the notes |
| Manufacturer's player | Quick, but may scale or compress the picture |
| General media player | Convenient, but may not stop at the exact frame |
| Capture of the screen | To be avoided |

## Tools by stage of work

| Stage | Examples |
|---|---|
| Imaging and hashing | FTK Imager, Guymager, hardware write blockers |
| Recovery from recorders | Magnet DVR Examiner |
| Playback and conversion | Manufacturer players, Amped FIVE, FFmpeg |
| Metadata | MediaInfo, ExifTool, FFprobe |
| Enhancement | Amped FIVE |
| Authentication | Amped Authenticate |
| Image processing and research | OpenCV |

**Amped FIVE** applies filters for enhancement, measurement and presentation, and keeps a history of every step and setting. **Amped Authenticate** examines file structure, metadata, compression and sensor noise for evidence of origin and alteration. An ordinary video editor is unsuitable for forensic work, chiefly because it keeps no such record and may re-encode the file without notice.

Products and owners change. The version used must always be stated.

## Selecting and validating a tool

A tool for forensic work should:

- leave the original unchanged
- record each step
- give the same output from the same input and settings
- use published and accepted methods
- support the formats actually met

**Validation** means testing the tool on recordings whose properties are already known, such as the number of frames, the times and any edits. The results, errors and version are recorded, and the test is repeated after an update. A licence and a good reputation do not take the place of this. Laboratories accredited to **ISO/IEC 17025** must show that their methods are fit for the purpose.
