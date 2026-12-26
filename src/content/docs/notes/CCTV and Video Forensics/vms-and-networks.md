---
title: "Video management systems and CCTV networks"
description: "What a VMS does, network layouts, system design and bandwidth."
sidebar:
  order: 5
---

## Video management system (VMS)

A VMS is software used to manage, watch, record, search and export video from many cameras in one place. Banks, offices, airports and campuses use it.

| Component | What it does |
|---|---|
| Cameras | Capture video |
| VMS server and software | Manage streams, recording, playback and search |
| Network | Switches, routers and cables that connect the devices |
| Storage | Keeps recordings on HDD, SSD, NAS, SAN or cloud |
| Client workstation | Lets operators view live and recorded video |
| User management and audit logs | Control access and record what users do |

### How it works

1. **Capture**
2. **Transmission**
3. **Processing** and compression
4. **Recording:** continuous, scheduled or triggered by an event
5. **Management** of feeds and permissions
6. **Retrieval** by camera, date or time
7. **Export:** preserve the original and hash it

### Benefits

- Many cameras in one interface, including remote access
- Fast search by camera, date, time or event
- Access control and audit logs
- Links with alarms and access-control systems
- Can grow with the site

A VMS makes footage easy to find. It does not prove that a recording is authentic.

## Network layouts (topology)

Topology is how cameras, recorders, network equipment and monitoring stations are arranged and connected.

| Topology | Arrangement | Note |
|---|---|---|
| **Star** | All devices connect to a central switch | Easy to manage, but a switch failure affects many devices |
| **Bus** | Devices share one backbone | A backbone fault disrupts communication. Uncommon in modern IP CCTV |
| **Ring** | Devices form a closed loop | A redundant ring can reroute if a link fails |
| **Mesh** | Many interconnected paths | Resilient, but costly and complex |
| **Hybrid** | A combination | Common in large institutions |

**Why the examiner needs to know it**

- Which camera recorded the incident
- Whether that camera feeds a DVR or an NVR
- Where the recording is stored: locally or remotely
- Whether the cameras' clocks are synchronised

**The camera often does not hold the original recording.** It may be on a DVR, NVR, SD card or remote server, so find out before collecting evidence.

## Designing a system

- **Purpose:** general monitoring, identifying faces and reading number plates have different needs.
- **Placement:** cover key areas and reduce blind spots.
- **Resolution and frame rate:** match the detail and movement expected. Higher settings need more bandwidth and storage.
- **Lighting:** dark areas may need infrared or low-light cameras.
- **Storage:** enough for the required retention period.
- **Network:** able to carry the total bitrate, secure, and with synchronised time.

CCTV can also be linked with access control (door and card events), alarms, video analytics and a central control room.

## Bandwidth

Bandwidth is the amount of data carried per unit of time, in Mbps or Gbps. It depends on resolution, frame rate, compression, how busy the scene is and the number of cameras.

**Example:** 12 cameras × 4 Mbps = **48 Mbps**, plus spare capacity for overhead, playback, exports and changes in bitrate.

Too little bandwidth can cause **dropped frames**, which matters when judging whether a recording is complete.
