---
title: "Object, motion and crowd detection"
description: "The principal detection functions of video analytics, how they operate, and what an alert means."
sidebar:
  order: 11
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

## Motion detection

Motion detection identifies changes between frames, usually by frame comparison, background subtraction or the measurement of optical flow. It is used to trigger alerts and to restrict recording to periods of movement, which saves storage.

It is prone to **false triggers** from changes in light, moving leaves, rain and shadows.

## Vertical motion detection

This function responds only to movement up or down within a selected area. It can flag climbing, falling or an object being dropped, and it reduces false alarms. A perimeter camera so configured ignores people walking past but raises an alert when someone climbs the wall.

## Left and removed items

Both functions compare the scene with a stored background. A **left**, or abandoned, item is a new object that appears and remains still for longer than a set time, such as an unattended bag at an airport. A **removed** item is one that formed part of the scene and has disappeared, such as an exhibit taken from a museum.

## Loitering

Loitering detection flags a person who remains in an area beyond a set time, for example someone waiting near an ATM for much longer than usual. It combines detection, tracking and a time limit.

## Crowd detection

Crowd detection estimates the number of people present and raises an alert at a set limit. It is used in crowd management, event safety and the prevention of stampedes. Individuals are counted when few are present. In a dense crowd, density is estimated instead.

## Interpreting an alert

There may be an ordinary explanation. The person may simply have been waiting, or the bag put down for a moment. An alert is a prompt to review the footage and does not establish wrongdoing.
