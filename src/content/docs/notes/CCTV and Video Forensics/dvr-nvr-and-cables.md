---
title: "Analogue and IP systems, DVR, NVR and cables"
description: "The differences between analogue and IP systems, DVR and NVR recorders, and the cables that connect them."
sidebar:
  order: 3
---

![Analogue camera to DVR by coaxial cable, and IP camera to NVR by Ethernet](./dvr-nvr.svg)

Whether a system is analogue or IP-based determines where the video is encoded, how it travels and where the examiner should look for the recording.

## Analogue and IP systems

| | Analogue CCTV | IP CCTV |
|---|---|---|
| **Signal** | Analogue video, though HD-over-coax versions exist | Digital video over an IP network |
| **Connection** | Usually coaxial cable | Ethernet, sometimes wireless |
| **Recorder** | Usually a DVR | Usually an NVR, server or VMS |
| **Encoding** | Usually by the DVR | Usually by the camera |
| **Resolution** | Depends on the analogue standard | A wide range, including high resolution |
| **Remote access** | Requires a DVR connected to a network | Through a configured network |
| **Power** | Separate, or in a combined (Siamese) cable | May use PoE, with power and data in one cable |
| **Security concerns** | The physical system and the recorder | Network security, passwords, firmware and access control |
| **Source of footage** | Usually the DVR | NVR, server, camera or linked storage |

An old shop that already has coaxial cable may choose HD-over-coax, while a new campus may choose IP cameras with PoE. Hybrid recorders accept both, so the examiner should inspect the actual system instead of relying on its label.

## Recorders

A **digital video recorder (DVR)** records from cameras connected directly to it and digitises the signal where necessary. A **network video recorder (NVR)** records digital streams that arrive over a network from IP cameras.

| | DVR | NVR |
|---|---|---|
| **Cameras** | Analogue or analogue HD | IP |
| **Input** | Direct video connection, usually coaxial | Digital network stream |
| **Location of encoding** | Usually the recorder | Usually the camera |
| **Network bandwidth** | Not used by the analogue feed | Used by every stream |
| **Number of cameras** | Limited by the number of inputs | Depends on the limits of the network and recorder |
| **Points to verify** | Channel mapping, recorder clock, proprietary export format, logs | Network and source details, camera clock, storage in the camera, export format, logs |

Both store video digitally. They differ in the type of camera, the place where encoding occurs and the route by which the video travels.

## Cables

| Cable | Principal use | Characteristics |
|---|---|---|
| **Coaxial (RG-59, RG-6)** | Analogue camera to DVR | Uses BNC connectors. RG-6 is thicker, with lower loss on longer runs |
| **Siamese** | Video and power together | Coaxial cable and power wires in one jacket |
| **Ethernet (Cat5e, Cat6)** | IP cameras | Can also carry power (PoE). Cat6 offers better bandwidth |
| **Fibre-optic** | Long distances and high bandwidth | Very low loss and immunity to electromagnetic interference. Requires optical equipment |
| **Power** | Supply to the camera | Often 12 V DC or 24 V AC. May be unnecessary with PoE |
| **HDMI, VGA** | Recorder to monitor | For display only. VGA is older and analogue |
| **USB** | Recorder to storage device | Mainly for exporting footage |

The type of cable proves nothing about whether footage is complete. What must be recorded is the method by which it was exported.
