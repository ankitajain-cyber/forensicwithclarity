---
title: "Collecting and preserving CCTV evidence"
description: "Acquisition of footage at the scene, extraction from recorders, preservation and chain of custody."
sidebar:
  order: 12
---

Acquisition is the collection of recordings or stored data from a camera, DVR, NVR, VMS or other storage in a manner that keeps the evidence intact.

**Speed matters most.** Many recorders keep only a week or two of footage, and what has been overwritten cannot be collected later.

## Finding the footage

The search begins with every camera that could have recorded the event, the approach to it or the departure from it. This includes shops, houses, ATMs, traffic cameras, buses and dashboard cameras. For each, the investigator notes the owner, the view, the retention period and the condition of the clock. The systems that will overwrite soonest are dealt with first.

Where an owner is unwilling, a person may be required in writing to produce a document or thing, including electronic records, under **Section 94 of the Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023**. Search and seizure must be recorded by audio-video means under **Section 105**.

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

Both clocks should be photographed together, and the reference recorded, for example a phone synchronised to network time. The note should state the direction of the error in words, such as "the recorder is 7 minutes 20 seconds **fast**". For a recorder that is fast, the difference is subtracted. For one that is slow, it is added.

A clock may have been corrected, or may have drifted, between the incident and the visit. The logs should be examined for any change of time, and the footage compared where possible with an event of known time.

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

| Challenge | Response |
|---|---|
| Short retention | Attend early, export at once, or secure the disk |
| Unknown password | Approach the owner, installer or manufacturer, and consider imaging the disk |
| Very large volume | Define a clear window of time and carry sufficient storage |
| Damaged disk | Avoid repeated attempts to start it, and refer it for specialist recovery |
| Footage stored elsewhere | Establish the topology, then approach the server or provider |

## Preservation

The **native format** and its player are retained. Where conversion is necessary, the original export is kept separately. The evidence is hashed and every copy verified against it. Analysis and enhancement are performed only on a **verified working copy**, and the evidence is stored with restricted access.

| Item | Care |
|---|---|
| **Master copy** | Kept on write-protected media or a controlled evidence server, and not used for viewing |
| **Working copies** | Made from the master and verified by hash before use |
| **Hard disks** | Packed in anti-static bags, padded and kept from heat, moisture and strong magnets |
| **Recorders** | Packed whole with the disks in place, and not started again without reason |
| **Player, logs and notes** | Kept with the footage, since a file that cannot be played is of little use |
| **Long-term storage** | Verified by hash at intervals, and moved to new media before the old media fail |

Four principles are widely followed in digital work.

1. No action should change the original data.
2. If the original must be accessed, the person doing so must be competent and able to explain the effect.
3. A record of every process should allow another examiner to repeat it.
4. The person in charge of the case is responsible for seeing that these principles are followed.

## Chain of custody

The chain of custody is the chronological record of the persons who collected, held, transferred, examined and stored the evidence. It identifies who collected the footage and when and where this was done, documents every transfer between investigators and laboratories, and records each examination, export and stage of processing. By demonstrating controlled handling, it helps the court to assess the evidence.

A custody form should contain:

- the case number
- a description and unique identifier of the evidence
- signatures, dates and times
- details of transfer and storage
- hash values, where applicable
- the condition of the seals at each transfer

### An illustration

*Hypothetical entries.*

| Date and time | From | To | Purpose | Condition |
|---|---|---|---|---|
| 12 March, 14:20 | Scene officer | Malkhana in-charge | Deposit | Seal intact, hash recorded |
| 13 March, 10:05 | Malkhana in-charge | Messenger | Transport to the laboratory | Seal intact |
| 13 March, 13:40 | Messenger | Laboratory receiving officer | Examination | Seal intact, hash verified |

### How the chain is broken

- a transfer without a signature or time
- a seal found broken, or its condition not noted
- footage copied to a personal phone or laptop
- no hash calculated at the time of collection
- copies made without a record
- a description that does not match the article

A break does not automatically exclude the evidence. It allows the defence to suggest alteration or substitution, and may reduce the weight the court gives it.

## References checked

- SWGDE: [Best Practices for Data Acquisition from Digital Video Recorders](https://www.swgde.org/documents/published-complete-listing/17-v-002-swgde-best-practices-for-data-acquisition-from-digital-video-recorders/), on native formats and prompt acquisition
- NIST: [NISTIR 8161](https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8161.pdf), on recording the difference between the system clock and the correct time
