---
title: "Photogrammetry and 3D photography"
description: "Measuring from photographs: overlap, relief displacement, three-dimensional models and their limits."
sidebar:
  order: 12
---

> **Photogrammetry** is the science of obtaining reliable measurements of objects and places from photographs.

A photograph is a **perspective** view: all rays pass through one point, the lens. A map is an **orthogonal** view, as if every point were seen from directly above. Photogrammetry converts the first into the second.

## Seeing depth

Each eye sees the world from a slightly different position, and the brain turns the difference into depth. **Stereoscopic**, or 3D, photography copies this. Two photographs are taken from points a short distance apart, and each is shown to one eye. Charles Wheatstone described the first stereoscope in 1838.

The shift of a point between two photographs is its **parallax**. Near points shift more than far ones. If the distance between the camera positions is known, the distance of the point can be calculated.

## Why an aerial photograph is not a map

| Error | Cause | Remedy |
|---|---|---|
| **Relief displacement** | Differences in height | Correction with a height model |
| **Tilt displacement** | The camera was not vertical | Rectification |
| **Optical distortion** | Faults of the lens; small in modern lenses | Calibration of the camera |

## Relief displacement

The top of a tall object is recorded farther from the centre of the photograph than its base. Towers therefore appear to **lean outwards**.

> **d = r × h ÷ H**

- *d*: displacement on the photograph
- *r*: distance on the photograph from the centre to the **top** of the object
- *h*: height of the object
- *H*: flying height above its base

The displacement is zero at the centre. It grows towards the edge and falls as the aircraft climbs.

It is an error for a map, and a source of information for an investigator. If *d*, *r* and *H* are measured, the **height** can be found. Suppose the top of a chimney lies 50 mm from the centre, its image is 3 mm long, and the aircraft was at 1200 m:

> h = 3 × 1200 ÷ 50 = **72 m**

## Building a 3D model

1. Photograph the subject from many positions, each picture **overlapping** the next by 60 to 80 per cent.
2. Keep the focal length, focus and light unchanged.
3. Include **scale bars** or measured points.
4. The software finds the same points in several pictures and calculates where each camera stood.
5. It produces a cloud of points, then a surface, and lays the photographs over it.
6. Check the model against distances that were measured by hand and **not** used to build it.

Agisoft Metashape and Pix4D are two programs in common use.

Without a known distance, the model has the right shape but **no size**.

## Kinds

| Kind | Platform | Use |
|---|---|---|
| **Aerial** | Drone or aircraft | Crash sites, large outdoor scenes |
| **Terrestrial, or close-range** | Camera on the ground, often on a tripod | Rooms, vehicles, shoe prints, injuries |
| **Mobile** | Phones, body-worn cameras, hand-held units | Rapid coverage |
| **Micro** | Macro lens or microscope | Tool marks, small fragments |

## Measuring from a single picture

CCTV often supplies only one view. In **reverse projection**, the camera is left in place or an identical view is set up, and a measuring rod is placed where the person stood. The recorded frame is laid over the new view and the height is read. Shoes, posture and the lean of a walking person must be allowed for, and the result is given as a **range**.

## Limits

Shiny, transparent and plain surfaces give the software nothing to match. Hidden areas stay empty, and some programs fill them by estimation. The report should state the error found in the check measurements, and any part of the model that was filled in.

## References

- SWGDE: [Best practices for the forensic use of photogrammetry, 2022](https://www.swgde.org/wp-content/uploads/2023/11/2022-01-13-SWGDE-Best-Practices-for-the-Forensic-Use-of-Photogrammetry_v1.2.pdf)
- University of Oldenburg, SEOS: [Relief displacement](https://seos-project.uni-oldenburg.de/3d-models/3d-models-c02-p02-s01.html)
