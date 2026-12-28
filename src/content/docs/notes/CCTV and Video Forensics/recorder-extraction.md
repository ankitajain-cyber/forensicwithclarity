---
title: "Extracting data from DVRs and NVRs"
description: "Export, disk imaging and other methods compared, with a procedure for recovering footage from a recorder."
sidebar:
  order: 13
---

Recorders do not follow a common standard. Each manufacturer may use its own file system, video format and player, and a disk removed from a DVR will often appear empty or unformatted when connected to an ordinary computer. The method of extraction must therefore be chosen with care.

**A computer that offers to "initialise" or "format" such a disk must never be allowed to do so.**

## Methods compared

| Method | Advantage | Limitation |
|---|---|---|
| **Native export** | Quick, done at the scene, keeps the original format | Only what is selected. A password may be needed, and some models re-encode |
| **Export as AVI or MP4** | Plays anywhere | May be re-encoded, with loss of quality and metadata. Not suitable as the master |
| **Export over the network** | Reaches many cameras from one place | Depends on access and speed. The main stream must be selected |
| **Imaging of the disk** | The most complete, including logs and possibly deleted footage | Needs equipment, time and software that understands the file system |
| **Seizure of the recorder** | Full examination in the laboratory | The owner loses the system, and transport carries risk |
| **Memory card or cloud** | A second source if the recorder failed | Limited content, and a provider requires legal process |
| **Filming the screen** | Always possible | Poor quality and no metadata. A last resort |

In a serious case, native export and imaging are often both used. Export provides the footage quickly, and the image preserves everything else.

## Procedure

1. **Photograph** the recorder, its screen, connections and labels.
2. **Record** the make, model, serial number, channels and the camera on each channel.
3. **Compare the clock** with a reliable source and note the difference and time zone.
4. **Note the settings**: recording mode, resolution, frame rate, retention and user accounts.
5. **Save the logs** before they too are overwritten.
6. **Extract** the footage by the chosen method, with a margin before and after the event.
7. **Obtain the player** or codec.
8. **Hash** the export or image and record the result.
9. **Test** a copy, to confirm that it plays and covers the right cameras and times.
10. **Seal, label and enter** the item in the custody record.

Step 9 is sometimes omitted, and an empty or wrong export is then discovered after the original has been overwritten.

## Write blockers

A write blocker allows a disk to be read while preventing anything from being written to it. Without one, an operating system may alter the disk merely by connecting to it. The blocker may be a hardware device or software, and it should be tested before use.

A write blocker protects a disk **after** it has been removed. It does not prevent the recorder itself from overwriting footage while it continues to run.

## Should the recorder be switched off?

There is no single answer. While it runs, it may be overwriting the relevant period. If it is stopped, volatile information and an unlocked session may be lost, and an old disk may fail to start again. The decision is based on the retention period, the state of the system and the procedure of the agency, and the reason is written down.

## Deleted and overwritten footage

Deleting a recording often removes only its entry in the index. The data remain until the space is used again, and specialist software may recover them, sometimes with the channel and time. Once overwritten, a block of video is not recoverable in practice. What survives is often a collection of fragments, which must be reported as incomplete.

## Common difficulties

- proprietary file systems, formats and players
- wrong clocks and time zones
- passwords that are unknown or withheld
- disks that are failing, or that belong to a RAID array
- slow export of large volumes
- re-encoding during export, which may not be announced by the recorder

## References checked

- SWGDE: [Best Practices for Data Acquisition from Digital Video Recorders](https://www.swgde.org/documents/published-complete-listing/17-v-002-swgde-best-practices-for-data-acquisition-from-digital-video-recorders/)
