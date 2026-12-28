---
title: "Object, motion and item detection"
description: "The principal detection functions of video analytics, how they operate, and what an alert means."
sidebar:
  order: 20
---

| Function | Question addressed |
|---|---|
| **Object detection** | What is present in the scene, and where? |
| **Motion detection** | Has anything moved? |
| **Vertical motion detection** | Has anything risen or fallen? |
| **Left item detection** | Has something been left behind? |
| **Removed item detection** | Has something disappeared? |
| **Loitering detection** | Has a person remained too long? |
| **Crowd detection** | How many people are present? |

## Object detection

Object detection locates and classifies objects such as people, vehicles and bags, usually by drawing a box around each. Most other analytics depend on it. Methods range from background subtraction to deep learning.

| Task | Question answered | Output |
|---|---|---|
| **Classification** | What is in the picture? | One label |
| **Detection** | What is present, and where? | Boxes with labels |
| **Segmentation** | What is the exact outline? | A mask of pixels |
| **Tracking** | Where does it go? | The same number carried across frames |

A detector gives each box a **confidence score**, such as "person 0.92". The score is a measure used by the software. It is not a 92 per cent probability that a court could rely upon.

**Two-stage** detectors, such as Faster R-CNN, first propose regions and then classify them. They tend to be more accurate and slower. **One-stage** detectors, such as YOLO and SSD, do both at once and suit live video. In either case, a final step removes duplicate boxes around one object.

Accuracy falls when the object is small, hidden, badly lit or seen from directly above. An object of a kind not included in the training cannot be named correctly.

## Motion detection

Motion detection identifies changes between frames, usually by frame comparison, background subtraction or the measurement of optical flow. It is used to trigger alerts and to restrict recording to periods of movement, which saves storage.

It is prone to **false triggers** from changes in light, moving leaves, rain and shadows. It may also miss slow movement, or a person whose clothing matches the background.

| Setting | Effect |
|---|---|
| **Sensitivity** | How much change counts as movement |
| **Minimum size** | Ignores small changes, such as insects |
| **Zone or mask** | Limits the area examined |
| **Pre- and post-record** | Keeps some seconds before and after the event |

These settings decide what was recorded, so they are collected with the footage. A system that records only on motion will have gaps, and these are not in themselves suspicious.

### Basic and object-based detection

Basic detection knows only that pixels changed. Object-based detection first finds a person or vehicle, then applies a rule about its place or direction. It raises far fewer false alarms and gives an alert with a specific meaning, such as "person entered zone B".

## Vertical motion detection

This function responds only to movement up or down within a selected area. It can flag climbing, falling or an object being dropped, and it reduces false alarms. A perimeter camera so configured ignores people walking past but raises an alert when someone climbs the wall.

Other uses are balconies, stairs, lift shafts and the detection of falls. Because of perspective, a person walking directly away from a high camera also moves **up** the picture, so the angle of the camera affects the result. Manufacturers implement the function differently, and the product documentation should be consulted.

## Left and removed items

Both functions compare the scene with a stored background. A **left**, or abandoned, item is a new object that appears and remains still for longer than a set time, such as an unattended bag at an airport. A **removed** item is one that formed part of the scene and has disappeared, such as an exhibit taken from a museum.

| | Left item | Removed item |
|---|---|---|
| **Event** | A new object appears and stays | An existing object disappears |
| **Chief use** | Unattended bags at stations and airports | Theft from museums, shops and laboratories |
| **Setting** | The time for which it must remain | The time for which it must be missing |

**Difficulties.** People may pass in front of the object. A change of light may resemble a change of object. In time, the system may absorb a stationary bag into its background and cease to report it. A bag beside its seated owner is not abandoned.

**Use in an investigation.** The alert gives a time from which the examiner can work backwards through the footage to see who left or took the item, and then follow that person on other cameras.

## Loitering

Loitering detection flags a person who remains in an area beyond a set time, for example someone waiting near an ATM for much longer than usual. It combines detection, tracking and a time limit. It is treated further in the note on [crowds and behaviour](../crowds-and-behaviour/).

## Crowd detection

Crowd detection estimates the number of people present and raises an alert at a set limit. It is used in crowd management, event safety and the prevention of stampedes. Individuals are counted when few are present. In a dense crowd, density is estimated instead. The methods are described in the note on [crowds and behaviour](../crowds-and-behaviour/).

## Interpreting an alert

There may be an ordinary explanation. The person may simply have been waiting, or the bag put down for a moment. An alert is a prompt to review the footage and does not establish wrongdoing.
