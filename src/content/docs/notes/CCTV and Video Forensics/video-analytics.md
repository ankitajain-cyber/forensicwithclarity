---
title: "Intelligent video analytics"
description: "How software interprets video, where the analysis is performed, and the principle of video synopsis."
sidebar:
  order: 19
---

Intelligent video analytics (IVA) is the automatic interpretation of video by software based on artificial intelligence. It can monitor activity in real time, extract metadata, raise alerts and summarise large volumes of footage.

Video is treated as a series of frames, each processed as an image. The software searches for events defined in advance, such as intrusion, loitering, line crossing, crowding or the removal of an object. In **real-time** operation it tracks activity and raises an alert as events occur. In **post-event** operation it searches recordings for something that has already happened.

The output is the software's **interpretation** of a picture. It may state that a person crossed a line at a certain time. It cannot state who the person was with certainty, or why the line was crossed.

## How it developed

Early systems compared pixels from one frame to the next and could say only that something had changed. Methods based on **deep learning** use neural networks trained on large sets of labelled pictures. They distinguish a person from a car or a dog, follow each separately, and allow a search such as "person with a rucksack". Their weakness is that the result is a probability, and it depends on what the network was trained to recognise.

## Rationale and applications

Human operators cannot reliably watch many cameras or very long recordings. Analytics reduces cost and human error and can process many kinds of image and video. It is applied in smart cities, transport, security and crowd management. Its forensic uses include video synopsis, enhancement and the detection of unusual events.

| Field | Application |
|---|---|
| **Security** | Intrusion, unattended baggage, crowding, fire and smoke |
| **Transport** | Counting and classifying vehicles, control of signals, detection of stopped or wrong-way vehicles |
| **Retail** | Counting customers, queues and heat maps |
| **Investigation** | Search by object, colour or direction, synopsis, tracing across cameras |
| **System health** | Detection of a camera that has been covered, turned or defocused |

The last is of particular interest to the examiner. A tamper alert may give the exact moment at which a camera was turned away.

## Workflow

1. The camera captures video.
2. The video is processed.
3. Objects or events are detected.
4. Rules are applied.
5. An alert is generated.
6. An operator reviews it.

An alert is a reason to look. It is not proof that anything happened.

### Errors

| Error | Example |
|---|---|
| **False positive** | A shadow is reported as an intruder |
| **False negative** | A person partly hidden by a vehicle is not reported |
| **Misclassification** | A van is recorded as a truck |

Performance depends on the angle, light, resolution, settings and training of the system. **The absence of an alert does not show that nothing happened.**

## Location of the analysis

| Architecture | Where analysis runs | Strength | Limitation |
|---|---|---|---|
| **Edge** | Inside the camera | Less network traffic and faster alerts | Limited processing power and memory |
| **Server** | On a central server | Powerful, with large storage and deep search | Needs high bandwidth and server capacity |
| **Hybrid** | The camera filters first and the server analyses further | Less traffic, server load and storage | Relies on the camera's first selection |

In a hybrid system the camera might select about 30 suspicious events and transmit only those, so that the server need not process all 24 hours.

| | Edge | Server | Hybrid |
|---|---|---|---|
| **Network load** | Low | High | Moderate |
| **Speed of alert** | Fastest | Depends on the network | Fast |
| **Suited to** | Simple rules at one camera | Search across many cameras and past recordings | Large modern systems |

The arrangement affects the evidence. In an edge system, the alert and its settings may exist only within the camera.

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

| | Fast-forward | Synopsis |
|---|---|---|
| **What is shown** | Every frame, faster | Moving objects only |
| **Order** | Kept | Changed |
| **Empty periods** | Still shown | Removed |
| **Speed of movement** | Increased | Usually natural |

Two people who were hours apart may appear to walk side by side, and the court must be told so if a synopsis is ever shown. An object that the software failed to detect will not appear at all, so a synopsis cannot prove that no one came. The software, version, filters and settings are recorded.

Because synopsis alters the order of events, it serves only as an aid to review. Conclusions must be based on the original footage and its true times.

## References checked

- Pritch, Rav-Acha, Gutman and Peleg: [Webcam Synopsis: Peeking Around the World](https://www.cs.huji.ac.il/~peleg/papers/webcam-synopsis.pdf), on activity tubes
- GitHub: [Luminoth](https://github.com/tryolabs/luminoth) and [Detectron](https://github.com/facebookresearch/Detectron), on their current status
