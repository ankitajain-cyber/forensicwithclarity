---
title: "Video management systems and CCTV networks"
description: "The functions of a VMS, network topology, system design and the calculation of bandwidth."
sidebar:
  order: 5
---

## Video management systems

A video management system (VMS) is software used to manage, view, record, search and export video from many cameras in one place. Banks, offices, airports and campuses rely on such systems.

| Component | Function |
|---|---|
| Cameras | Capture video |
| VMS server and software | Manage streams, recording, playback and search |
| Network | Connects the devices through switches, routers and cables |
| Storage | Holds recordings on HDD, SSD, NAS, SAN or cloud |
| Client workstation | Allows operators to view live and recorded video |
| User management and audit logs | Control access and record the actions of users |

### Workflow

Video is captured, transmitted, and then processed and compressed. Recording may be continuous, scheduled or triggered by an event. The system manages the feeds and the permissions attached to them, and allows footage to be retrieved by camera, date or time. On export, the original must be preserved and hashed.

### Advantages

A VMS brings many cameras into one interface, including for remote access, and allows rapid search by camera, date, time or event. It provides access control and audit logs, can be linked with alarms and access-control systems, and can grow with the site.

A VMS makes footage easy to find. It does not prove that a recording is authentic.

## Network topology

Topology describes how cameras, recorders, network equipment and monitoring stations are arranged and connected.

| Topology | Arrangement | Consequence |
|---|---|---|
| **Star** | All devices connect to a central switch | Easy to manage, but failure of the switch affects many devices |
| **Bus** | Devices share one backbone | A fault in the backbone disrupts communication. Uncommon in modern IP CCTV |
| **Ring** | Devices form a closed loop | A redundant ring can reroute traffic if one link fails |
| **Mesh** | Many interconnected paths | Resilient, but costly and complex |
| **Hybrid** | A combination of the above | Common in large institutions |

### Relevance to the examiner

The topology shows which camera recorded the incident, whether that camera feeds a DVR or an NVR, whether the recording is stored locally or remotely, and whether the cameras' clocks are synchronised.

**The camera often does not hold the original recording.** It may be on a DVR, an NVR, an SD card or a remote server, and its location should be established before any evidence is collected.

## System design

| Consideration | Requirement |
|---|---|
| Purpose | General monitoring, identification of faces and reading of number plates make different demands |
| Placement | Key areas must be covered and blind spots reduced |
| Resolution and frame rate | Matched to the detail and movement expected. Higher settings need more bandwidth and storage |
| Lighting | Dark areas may need infrared or low-light cameras |
| Storage | Sufficient for the required retention period |
| Network | Secure, with synchronised time and capacity for the total bitrate |

CCTV may also be integrated with access control (door and card events), alarms, video analytics and a central control room.

## Bandwidth

Bandwidth is the quantity of data carried per unit of time, expressed in Mbps or Gbps. It depends on resolution, frame rate, compression, the amount of activity in the scene and the number of cameras.

Twelve cameras at 4 Mbps each require **48 Mbps**, together with spare capacity for overhead, playback, exports and variation in bitrate.

Insufficient bandwidth can cause **dropped frames**, a matter of direct importance when the completeness of a recording is in question.
