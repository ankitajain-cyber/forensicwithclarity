---
title: "Intelligent video analytics"
description: "How software interprets video, where the analysis is performed, and the principle of video synopsis."
sidebar:
  order: 10
---

Intelligent video analytics (IVA) is the automatic interpretation of video by software based on artificial intelligence. It can monitor activity in real time, extract metadata, raise alerts and summarise large volumes of footage.

Video is treated as a series of frames, each processed as an image. The software searches for events defined in advance, such as intrusion, loitering, line crossing, crowding or the removal of an object. In **real-time** operation it tracks activity and raises an alert as events occur. In **post-event** operation it searches recordings for something that has already happened.

## Rationale and applications

Human operators cannot reliably watch many cameras or very long recordings. Analytics reduces cost and human error and can process many kinds of image and video. It is applied in smart cities, transport, security and crowd management. Its forensic uses include video synopsis, enhancement and the detection of unusual events.

## Workflow

1. The camera captures video.
2. The video is processed.
3. Objects or events are detected.
4. Rules are applied.
5. An alert is generated.
6. An operator reviews it.

An alert is a reason to look. It is not proof that anything happened.

## Location of the analysis

| Architecture | Where analysis runs | Strength | Limitation |
|---|---|---|---|
| **Edge** | Inside the camera | Less network traffic and faster alerts | Limited processing power and memory |
| **Server** | On a central server | Powerful, with large storage and deep search | Needs high bandwidth and server capacity |
| **Hybrid** | The camera filters first and the server analyses further | Less traffic, server load and storage | Relies on the camera's first selection |

In a hybrid system the camera might select about 30 suspicious events and transmit only those, so that the server need not process all 24 hours.

## Open-source libraries

| Library | Scope |
|---|---|
| **OpenCV** | Image classification, face recognition, object detection and tracking. Works with C++, Java and Python |
| **Luminoth** | Object detection in Python, built on TensorFlow and Sonnet. No longer maintained |
| **Detectron** | Object detection, segmentation and pose estimation. Superseded by Detectron2 |

## Video synopsis

Video synopsis condenses a long recording into a short clip while retaining the activity of interest.

1. Moving objects are separated from the background.
2. The activity of each object is followed through time as a "tube".
3. Events from **different times are displayed together** over one background, usually labelled with their original times.

Ten hours of car park footage may in this way be reduced to a few minutes showing every person and vehicle that appeared. For the investigator, it locates a relevant person or incident quickly, before detailed frame-by-frame examination begins.

Because synopsis alters the order of events, it serves only as an aid to review. Conclusions must be based on the original footage and its true times.

## References checked

- Pritch, Rav-Acha, Gutman and Peleg: [Webcam Synopsis: Peeking Around the World](https://www.cs.huji.ac.il/~peleg/papers/webcam-synopsis.pdf), on activity tubes
- GitHub: [Luminoth](https://github.com/tryolabs/luminoth) and [Detectron](https://github.com/facebookresearch/Detectron), on their current status
