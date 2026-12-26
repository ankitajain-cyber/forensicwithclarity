---
title: "Object, motion and crowd detection"
description: "How analytics detect objects, movement, abandoned items, loitering and crowds."
sidebar:
  order: 11
---

| Detection | What it answers |
|---|---|
| **Object** | What is in the scene, and where? |
| **Motion** | Did something move? |
| **Vertical motion** | Did something go up or down? |
| **Left item** | Has something been left behind? |
| **Removed item** | Has something gone missing? |
| **Loitering** | Has someone stayed too long? |
| **Crowd** | How many people are there? |

## Object detection

Finds and classifies objects, such as people, vehicles and bags, usually with a box drawn around each. Most other analytics depend on it. Methods range from background subtraction to deep learning.

## Motion detection

Finds changes between frames, usually by comparing frames, subtracting the background or measuring optical flow.

- Used to trigger alerts, and to record only when something moves, which saves storage.
- **False triggers:** changes in light, moving leaves, rain and shadows.

## Vertical motion detection

Responds only to movement up or down in a chosen area. It can flag climbing, falling or an object being dropped, and reduces false alarms.

**Example:** a perimeter camera ignores people walking past, but alerts when someone climbs the wall.

## Left and removed items

- **Left (abandoned) item:** a new object appears and stays still longer than a set time. **Example:** an unattended bag at an airport.
- **Removed item:** something that was part of the scene disappears. **Example:** an exhibit taken from a museum.

Both compare the scene with a stored background.

## Loitering

Flags a person who stays in an area longer than a set time. It combines detection, tracking and a time limit.

**Example:** someone waiting near an ATM for much longer than usual.

## Crowd detection

Estimates how many people are present, and alerts at a set limit. It is used for crowd management, event safety and preventing stampedes.

- **Few people:** counts individuals.
- **Dense crowd:** estimates density.

## Forensic caution

There may be an ordinary explanation: a person may be waiting, or a bag may have been put down for a moment. An alert is a prompt to review the footage, not proof of wrongdoing.
