---
title: "Analogue and IP systems, DVR, NVR and cables"
description: "How analogue and IP CCTV differ, DVR compared with NVR, and which cable does what."
sidebar:
  order: 3
---

![Analogue camera to DVR by coaxial cable, and IP camera to NVR by Ethernet](./dvr-nvr.svg)

## Analogue and IP cameras

| | Analogue CCTV | IP CCTV |
|---|---|---|
| **Signal** | Analogue video. HD-over-coax versions also exist | Digital video over an IP network |
| **Connection** | Usually coaxial cable | Ethernet, sometimes wireless |
| **Recorder** | Usually a DVR | Usually an NVR, server or VMS |
| **Encoding** | Usually done by the DVR | Usually done by the camera |
| **Resolution** | Depends on the analogue standard | Wide range, including high resolution |
| **Remote access** | Needs a DVR connected to a network | Through a configured network |
| **Power** | Separate, or in a combined (Siamese) cable | May use PoE: power and data in one cable |
| **Security concern** | The physical system and the recorder | Network security, passwords, firmware, access control |
| **Footage collected from** | Usually the DVR | NVR, server, camera or linked storage |

**Example:** an old shop that already has coaxial cable may choose HD-over-coax. A new campus may choose IP cameras with PoE.

Hybrid recorders accept both, so check the actual system and not only its label.

## DVR and NVR

- **DVR (digital video recorder):** records from cameras connected directly to it, and digitises the signal where needed.
- **NVR (network video recorder):** records digital streams that arrive over a network from IP cameras.

| | DVR | NVR |
|---|---|---|
| **Cameras** | Analogue or analogue HD | IP |
| **Input** | Direct video connection, usually coaxial | Digital network stream |
| **Encoding happens in** | Usually the recorder | Usually the camera |
| **Network bandwidth** | Not used by the analogue feed | Used by every stream |
| **Number of cameras** | Limited by its inputs | Depends on the network and recorder limits |
| **Forensic concern** | Channel mapping, recorder clock, proprietary export format, logs | Network and source details, camera clock, storage in the camera, export format, logs |

Both store video digitally. The difference is the camera type, where encoding happens and how the video travels.

## Cables

| Cable | Main use | Key point |
|---|---|---|
| **Coaxial (RG-59, RG-6)** | Analogue camera to DVR | Uses BNC connectors. RG-6 is thicker, with lower loss on longer runs |
| **Siamese** | Video and power together | Coaxial and power wires in one jacket |
| **Ethernet (Cat5e, Cat6)** | IP cameras | Can also carry power (PoE). Cat6 gives better bandwidth |
| **Fibre-optic** | Long distances and high bandwidth | Very low loss, and not affected by electromagnetic interference. Needs optical equipment |
| **Power** | Powers the camera | Often 12 V DC or 24 V AC. May not be needed with PoE |
| **HDMI, VGA** | Recorder to monitor | For display only. VGA is older and analogue |
| **USB** | Recorder to storage device | Mainly for exporting footage |

The type of cable does not prove that footage is complete. Record how the footage was exported.

## Quick revision

- Analogue camera → coaxial → **DVR**
- IP camera → Cat5e or Cat6 → **NVR**
- Long-distance network → **fibre**
- Recorder → monitor → **HDMI or VGA**
