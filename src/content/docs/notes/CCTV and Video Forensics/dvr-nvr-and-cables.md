---
title: "Analogue and IP systems, DVR, NVR and cables"
description: "The differences between analogue and IP systems, DVR and NVR recorders, and the cables that connect them."
sidebar:
  order: 7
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

## How each camera produces its picture

**An analogue camera** sends a continuous electrical signal, the composite video baseband signal (CVBS), to the recorder. The signal follows the PAL or NTSC standard and travels on coaxial cable with BNC connectors for about 300 m on RG-59. Detail is stated in television lines (TVL), typically 480 to 960. The camera does little beyond forming the picture. The DVR digitises, compresses and stores it.

**An IP camera** contains a small computer, whose parts work in sequence.

1. The **lens** focuses the scene on a CMOS **sensor**.
2. The **image signal processor** corrects colour and exposure and reduces noise.
3. The **encoder** compresses the video, usually to H.264 or H.265.
4. The **network interface** divides the data into packets and sends them, commonly by the streaming protocol RTSP.
5. A **card slot**, where present, keeps a local copy.

An IP camera commonly produces two streams: a high-quality **main stream** for recording and a smaller **sub-stream** for viewing on a phone. An export of the sub-stream made by mistake loses detail that the recorder still holds.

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

Both store video digitally. They differ in the type of camera, the place where encoding occurs and the route by which the video travels. **Hybrid recorders**, sold as XVR or HVR, accept both kinds of camera and are common where a system has been upgraded in stages.

### What a recorder can tell the examiner

| Source within the recorder | Value |
|---|---|
| Recorded video | The primary recording in most systems |
| Event and system logs | Loss of power, loss of video, motion events, logins, playback, exports, deletion and formatting |
| Date and time settings | The offset by which every event time must be corrected |
| Recording settings | Continuous or motion recording, resolution and retention, which may explain a gap |
| User accounts | The persons who had access |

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

### Coaxial cable

From the inside outward, coaxial cable has a central copper conductor, a dielectric insulator, a metal shield of braid or foil, and an outer jacket. The conductor carries the signal and the shield keeps out interference. A Siamese cable joins this to a pair of power wires.

### Ethernet and PoE

Ethernet cable has four twisted pairs and ends in RJ45 connectors. One run is limited to **100 m**. Cat5e carries up to 1 Gbps. Cat6 suffers less crosstalk and carries 10 Gbps over short runs. Under Power over Ethernet, the same cable also supplies the camera.

| Standard | Name | Power at the source | Power at the device |
|---|---|---|---|
| IEEE 802.3af | PoE | 15.4 W | 12.95 W |
| IEEE 802.3at | PoE+ | 30 W | 25.5 W |
| IEEE 802.3bt | PoE++ | 60 W or 90 W | 51 W or about 71 W |

The power may come from a PoE switch, a single-link injector or the NVR itself. Because one switch may power every camera, its failure can end all recording at the same moment.

### Fibre

Fibre carries data as light. Single-mode fibre reaches many kilometres and multi-mode fibre serves shorter distances. Fibre is unaffected by electrical interference and is used between buildings and along roads.

### Tracing the cables at a scene

Following each cable shows which camera feeds which channel, and where the recorder is. A cut or unplugged cable may explain missing footage and should be photographed before it is touched. The type of cable proves nothing about whether footage is complete. What must be recorded is the method by which it was exported.
