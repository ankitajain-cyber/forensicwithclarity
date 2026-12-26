---
title: "Collecting and preserving CCTV evidence"
description: "Steps for acquiring footage, extracting it from a DVR or NVR, and chain of custody."
sidebar:
  order: 6
---

Acquisition means collecting recordings or stored data from a camera, DVR, NVR, VMS or other storage, in a way that keeps the evidence intact.

## Steps at the scene

1. Secure the scene. Identify the relevant cameras and recorder, and photograph the setup.
2. Record the make, model, serial number, camera identifiers, **system time and time zone**.
3. Find the time of the incident and the period needed. Include footage from before and after the event.
4. Choose a suitable method (see the table below).
5. Keep the native files and any special player they need.
6. Calculate and record hash values, such as SHA-256, and verify the data.
7. Record errors, limitations and time differences.
8. Maintain the chain of custody and secure the evidence.

**Precautions**

- Do not casually switch off or restart a recorder.
- Avoid unnecessary changes to the original system.
- Do not assume an export contains every recording.

## Methods of extraction

| Method | What it gives |
|---|---|
| **Native export** | Selected recordings, through the recorder's own interface |
| **VMS export** | Recordings from a centrally managed system |
| **Local camera acquisition** | Footage from an SD card or other storage in the camera |
| **Forensic disk imaging** | A forensic image of the storage media, when justified and possible |

An export of selected video is not the same as a full forensic image of the recorder's storage.

## Common problems

- Proprietary formats may need the manufacturer's software.
- Older recordings may already be overwritten.
- RAID storage may need careful reconstruction.
- The system time may be wrong.
- Encryption or access controls may need an authorised procedure.
- Files may be corrupted, and network faults may leave gaps.
- An export may cover only some channels or times.

## Preserving footage

- Keep the **native format** and its player. If a conversion is needed, keep the original export separately.
- Hash the evidence, and verify every copy.
- Do analysis and enhancement only on a **verified working copy**.
- Store evidence with restricted access.

## Chain of custody

The record, in time order, of who collected, held, transferred, examined and stored the evidence.

**Why it matters**

- Identifies who collected the footage, and the date, time and place
- Documents every transfer between investigators and laboratories
- Records examinations, exports and processing
- Shows controlled handling, and helps the court assess the evidence

**A custody form should contain**

- Case number
- Description and unique identifier of the evidence
- Signatures, dates and times
- Transfer and storage details
- Hash values, where applicable

## Points checked against

- SWGDE: [Best Practices for Data Acquisition from Digital Video Recorders](https://www.swgde.org/documents/published-complete-listing/17-v-002-swgde-best-practices-for-data-acquisition-from-digital-video-recorders/), on native formats and acquiring footage quickly
- NIST: [NISTIR 8161](https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8161.pdf), on recording the difference between the system clock and the correct time
