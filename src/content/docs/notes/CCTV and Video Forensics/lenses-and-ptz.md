---
title: "Lenses, fish-eye and PTZ cameras"
description: "Focal length, interchangeable and varifocal lenses, dewarping of fish-eye footage, and the working of PTZ cameras."
sidebar:
  order: 3
---

The lens decides how much of a scene is recorded and how much detail each part of it receives. Two cameras with the same sensor can therefore produce evidence of very different value.

## Focal length and field of view

A **short focal length** gives a wide view in which every object is small. A **long focal length** gives a narrow view in which distant objects are large. The field of view also depends on the size of the sensor.

| Focal length | View | Typical use |
|---|---|---|
| About 2.8 mm | Wide | Rooms and halls |
| About 4 mm | Moderate | Entrances and shops |
| 12 mm and above | Narrow | Gates, counters and distant subjects |

These are examples for common small sensors, not fixed classes.

## C-mount cameras

A C-mount camera, often called a **box camera**, takes interchangeable lenses on a standard thread one inch in diameter. The distance from the mount to the sensor is **17.526 mm**. The related **CS-mount** has a distance of about 12.5 mm. A C-mount lens can be used on a CS-mount camera with a 5 mm ring, but a CS-mount lens will not focus correctly on a C-mount camera.

Such cameras are used where a special lens is required, as in banks, casinos, laboratories and on highways. They are bulky and visible, and outdoors they need a separate housing.

**For the examiner**, the lens actually fitted must be recorded. The model number of the camera says nothing about it.

## Varifocal lenses

A varifocal lens has an adjustable focal length, for example 2.8 to 12 mm, which the installer sets to suit the area.

| | Fixed lens | Varifocal lens |
|---|---|---|
| **Focal length** | One value | Adjustable within a range |
| **Setting up** | Simple | Must be adjusted and refocused |
| **Later change** | The lens or camera is replaced | The view can be altered |
| **Cost** | Lower | Higher |

A true **zoom** lens, as fitted to a PTZ camera, stays in focus while the focal length changes. A varifocal lens usually does not. Motorised versions allow both to be set remotely.

A wide setting may record the event and lose the identity. If the lens has been adjusted since the incident, measurements made from the present view will not apply to the earlier footage.

## Fish-eye cameras

A fish-eye camera covers about 180° or more from one point. Mounted at the centre of a ceiling, it can take in a whole room without moving. The picture it records is circular. Straight lines appear curved, and objects near the edge are stretched and contain few pixels.

### Dewarping

Dewarping is the software correction of this distortion. It may take place in the camera, the recorder or the viewing software, and produces one of the following:

- a panoramic strip
- a quad view, resembling four separate cameras
- a virtual PTZ view, in which the operator moves about within the recorded picture

### Precautions

1. Preserve the original circular recording. A dewarped view is derived from it, and both should be produced.
2. Do not take sizes or distances from the uncorrected picture.
3. Treat the appearance of a person near the edge with caution.
4. Record the software, version and settings, so that the result can be repeated.

Fish-eye footage is strong evidence of **what happened** across an area and weaker evidence of **who** was involved.

## PTZ cameras

A PTZ camera moves in three ways.

| Movement | Meaning | Typical range |
|---|---|---|
| **Pan** | Rotation from side to side | Often a continuous 360° |
| **Tilt** | Movement up and down | About 90°, and up to 180° in some models |
| **Zoom** | Change of focal length | 20× to 40× optical |

**Optical zoom** magnifies the scene before it is recorded and so adds real detail. **Digital zoom** only enlarges pixels that have already been captured.

### Construction and control

The unit contains a camera module with its zoom lens, pan and tilt motors, a control board and a weatherproof housing. In analogue systems, commands travel on a separate RS-485 cable, commonly by the Pelco-D or Pelco-P protocol. In IP systems, video and commands share one Ethernet cable, and the ONVIF standard allows equipment of different makes to work together.

### Modes of operation

| Mode | What the camera does |
|---|---|
| **Manual** | Follows the operator's joystick or mouse |
| **Preset** | Moves to a saved position |
| **Patrol or tour** | Visits a series of presets in turn |
| **Pattern** | Repeats a recorded path of movement |
| **Auto-tracking** | Follows a moving subject |
| **Alarm-linked** | Turns to a position when a sensor is triggered |

### Questions for the examiner

1. **Where was the camera pointing?** Preset, patrol and movement logs should be collected with the footage.
2. **What was it not recording?** The absence of an event from PTZ footage does not show that the event did not occur.
3. **Was the zoom optical or digital?**
4. **What do the fixed cameras show?** They supply the context that a close view leaves out.
