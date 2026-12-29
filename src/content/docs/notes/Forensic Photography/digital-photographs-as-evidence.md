---
title: "Digital photographs as evidence"
description: "Metadata, original files, hash values, enhancement, and what error level analysis can and cannot show."
sidebar:
  order: 13
---

A digital photograph can be copied without loss and altered without visible trace. Its value in court depends on being able to show **what was done to it** since the shutter closed.

## What digital recording changed

| Advantage | Difficulty |
|---|---|
| The result is seen at once, and a failed picture can be repeated | A poor picture is easily deleted, leaving a gap in the numbers |
| Copies are identical to the original | The "original" must be defined and protected |
| Images can be searched, sent and compared with databases | They can also be leaked |
| Enhancement is quick | Every step must be recorded |

## Metadata

Metadata is information stored **inside the file**. The camera writes it in the **EXIF** format.

| Entry | Value to the case |
|---|---|
| **Make, model, sometimes serial number** | Links the picture to a camera |
| **Date and time** | Places it in the sequence of events |
| **Exposure, focal length, flash** | Explains the appearance and the perspective |
| **Location**, if enabled | Places the camera |
| **Software** | May show that an editing program saved the file |

Metadata is useful and **not conclusive**. The time is only as correct as the camera's clock. Free programs can change any entry. Most messaging services remove it. Its absence is therefore not proof of tampering, nor is its presence proof of truth.

## From camera to court

1. Set the clock, and **photograph an accurate clock** or note the difference.
2. Record comparison evidence in raw or another lossless format.
3. Delete nothing. Keep the numbers in unbroken sequence.
4. Copy the card through a **write blocker**, and verify the copy by hash value.
5. Store the original copy on media that cannot be overwritten.
6. Work only on a further copy.
7. Record each transfer in the chain of custody.

When the camera or phone itself is evidence, the original **memory card** is seized, sealed and imaged in the laboratory.

## Hash values

A **hash** such as SHA-256 is a fixed-length value calculated from the whole file. A change of one bit gives a completely different value. If the hash taken at the scene matches the hash taken later, the file **has not changed between the two times**. It says nothing about whether the picture was honest when the first hash was taken.

## Enhancement

| Generally acceptable, if recorded | Needs special justification or is not acceptable |
|---|---|
| Brightness and contrast of the whole picture | Adding or removing any object |
| White balance | Cloning or "healing" |
| Cropping and enlargement, with the whole picture supplied | Generated detail |
| Selection of a colour channel | Changes that cannot be repeated by another examiner |

The test is whether another competent person, starting from the original and following the notes, would obtain the **same result**.

## Detecting manipulation

- **Visual examination:** shadows, reflections, perspective, edges and repeated areas.
- **Metadata and file structure:** whether they fit the camera that is claimed.
- **Sensor noise:** each sensor has a faint fixed pattern, known as **PRNU**, which can link a picture to one camera.
- **Error level analysis (ELA):** the picture is saved again as JPEG and compared with itself. Areas with a different history of compression may appear brighter.

ELA is a **screening aid**. Edges, texture, resizing and repeated saving also change the error level, so a bright area is not proof of editing, and an even picture is not proof of honesty. An opinion should never rest on ELA alone.

## Admissibility in India

A photograph in a file is an **electronic record**. Under **section 63 of the Bharatiya Sakshya Adhiniyam, 2023**, a copy is admitted when the conditions of the section are met and the certificate in the Schedule is supplied. The certificate has two parts, one signed by the person in charge of the device and one by an expert, and it states the hash value. The details are given in [CCTV in court](../../cctv-and-video-forensics/cctv-in-court/).

The photographer may be called to say that the picture is a **fair and accurate** representation of what was seen.

## References

- India Code: [Bharatiya Sakshya Adhiniyam, 2023](https://www.indiacode.nic.in/handle/123456789/20063)
- Neal Krawetz: [A picture's worth: digital image analysis and forensics](https://www.blackhat.com/presentations/bh-usa-07/Krawetz/Whitepaper/bh-usa-07-krawetz-WP.pdf), the paper that introduced ELA
