---
title: "Collecting and preserving CCTV evidence"
description: "Acquisition of footage at the scene, extraction from recorders, preservation and chain of custody."
sidebar:
  order: 6
---

Acquisition is the collection of recordings or stored data from a camera, DVR, NVR, VMS or other storage in a manner that keeps the evidence intact.

## Procedure at the scene

1. Secure the scene, identify the relevant cameras and recorder, and photograph the installation.
2. Record the make, model, serial number and camera identifiers, together with the **system time and time zone**.
3. Establish the time of the incident and the period required, allowing for footage before and after the event.
4. Select a suitable method of extraction.
5. Retain the native files and any proprietary player they require.
6. Calculate and record hash values, such as SHA-256, and verify the data.
7. Document errors, limitations and time differences.
8. Maintain the chain of custody and secure the evidence.

A recorder should not be casually switched off or restarted, and unnecessary changes to the original system should be avoided. Nor should it be assumed that an export contains every recording.

## Correcting the system clock

The displayed time of a recorder is compared with the correct time, and the difference is documented. It is then applied to every time read from the footage.

## Methods of extraction

| Method | Result |
|---|---|
| **Native export** | Selected recordings, through the recorder's own interface |
| **VMS export** | Recordings from a centrally managed system |
| **Local camera acquisition** | Footage from an SD card or other storage within the camera |
| **Forensic disk imaging** | A forensic image of the storage media, where justified and possible |

An export of selected video is not equivalent to a full forensic image of the recorder's storage.

## Difficulties commonly encountered

- Proprietary formats may need the manufacturer's software.
- Older recordings may already have been overwritten.
- RAID storage may require careful reconstruction.
- The system time may be wrong.
- Encryption or access controls may call for an authorised procedure.
- Files may be corrupted, and network faults may leave gaps.
- An export may cover only certain channels or times.

## Preservation

The **native format** and its player are retained. Where conversion is necessary, the original export is kept separately. The evidence is hashed and every copy verified against it. Analysis and enhancement are performed only on a **verified working copy**, and the evidence is stored with restricted access.

## Chain of custody

The chain of custody is the chronological record of the persons who collected, held, transferred, examined and stored the evidence. It identifies who collected the footage and when and where this was done, documents every transfer between investigators and laboratories, and records each examination, export and stage of processing. By demonstrating controlled handling, it helps the court to assess the evidence.

A custody form should contain:

- the case number
- a description and unique identifier of the evidence
- signatures, dates and times
- details of transfer and storage
- hash values, where applicable

## References checked

- SWGDE: [Best Practices for Data Acquisition from Digital Video Recorders](https://www.swgde.org/documents/published-complete-listing/17-v-002-swgde-best-practices-for-data-acquisition-from-digital-video-recorders/), on native formats and prompt acquisition
- NIST: [NISTIR 8161](https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8161.pdf), on recording the difference between the system clock and the correct time
