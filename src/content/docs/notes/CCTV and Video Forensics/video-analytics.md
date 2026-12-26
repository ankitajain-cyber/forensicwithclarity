---
title: "Intelligent video analytics"
description: "How software analyses video, where it runs, and how video synopsis works."
sidebar:
  order: 10
---

Intelligent video analytics (IVA) uses AI to analyse video automatically. It can watch activity in real time, extract metadata, send alerts and summarise large amounts of footage.

Video is treated as a series of frames, and each frame is processed as an image. The software looks for events set in advance, such as intrusion, loitering, line crossing, crowding or an object being removed.

## Two modes

- **Real-time:** tracks activity and alerts as things happen.
- **Post-event:** searches recordings for something that has already happened.

## Why it is used

- People cannot watch many cameras or very long footage reliably.
- It reduces cost and human error.
- It handles many kinds of image and video.

**Uses:** smart cities, transport, security, crowd management and forensic work, such as video synopsis, enhancement and finding unusual events.

## Workflow

1. The camera captures video.
2. The video is processed.
3. Objects or events are detected.
4. Rules are applied.
5. An alert is generated.
6. An operator reviews it.

An alert is a reason to look, not proof that something happened.

## Where the analysis runs

| Type | Where | Strength | Limitation |
|---|---|---|---|
| **Edge** | Inside the camera | Less network traffic and faster alerts | Limited processing power and memory |
| **Server** | A central server | Powerful, with large storage and deep search | Needs high bandwidth and server capacity |
| **Hybrid** | Camera filters first, server analyses further | Less traffic, server load and storage | Relies on the camera's first selection |

**Example:** in a hybrid system, the camera picks out about 30 suspicious events and sends only those, so the server does not process all 24 hours.

## Open-source libraries

- **OpenCV:** image classification, face recognition, object detection and tracking. Works with C++, Java and Python.
- **Luminoth:** object detection in Python, built on TensorFlow and Sonnet. No longer maintained.
- **Detectron:** object detection, segmentation and pose estimation. Now replaced by Detectron2.

## Video synopsis

Video synopsis turns a long recording into a short clip, while keeping the activity of interest.

1. Moving objects are separated from the background.
2. Each object's activity is followed through time as a "tube".
3. Events from **different times are shown together** over one background, usually labelled with their original times.

**Example:** 10 hours of car park footage becomes a few minutes showing every person and vehicle that appeared.

**Forensic use:** finds a relevant person or incident quickly, before detailed frame-by-frame examination.

**Caution:** synopsis changes the order of events. It is only an aid to review, so base conclusions on the original footage and its true times.

## Points checked against

- Pritch, Rav-Acha, Gutman and Peleg: [Webcam Synopsis: Peeking Around the World](https://www.cs.huji.ac.il/~peleg/papers/webcam-synopsis.pdf), on activity tubes
- GitHub: [Luminoth](https://github.com/tryolabs/luminoth) and [Detectron](https://github.com/facebookresearch/Detectron), on their current status
