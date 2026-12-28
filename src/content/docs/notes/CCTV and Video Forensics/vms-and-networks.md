---
title: "Video management systems and CCTV networks"
description: "The functions and types of VMS, the network that carries the video, its topology and its security."
sidebar:
  order: 10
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

A VMS is also called central management software (CMS). Two smaller parts deserve mention. A **video encoder** converts an analogue feed into an IP stream so that old cameras can join the system, and it may compress the video a second time. A **time server**, using the Network Time Protocol (NTP), keeps the clocks of all devices together.

### Types

| Type | Where it runs | Example | Consideration |
|---|---|---|---|
| **Centralised** | One central server | A university campus | Simple to manage, but failure of the server affects everything |
| **Distributed** | A server at each site, linked to a central platform | Branches of a bank | Resilient, but more complex to maintain |
| **Cloud** | Servers of a provider | Shops with several branches | Accessible anywhere, but dependent on the internet and the provider |
| **On-premises** | The organisation's own servers | A hospital or laboratory | Full control, with the burden of maintenance |

The type decides where the evidence lies, and so whether it is obtained by export, by imaging a server or by a request to a provider.

### Workflow

Video is captured, transmitted, and then processed and compressed. Recording may be continuous, scheduled or triggered by an event. The system manages the feeds and the permissions attached to them, and allows footage to be retrieved by camera, date or time. On export, the original must be preserved and hashed.

### Advantages

A VMS brings many cameras into one interface, including for remote access, and allows rapid search by camera, date, time or event. It provides access control and audit logs, can be linked with alarms and access-control systems, and can grow with the site.

A VMS makes footage easy to find. It does not prove that a recording is authentic.

### Limitations

- A network, storage or power failure can stop the recording.
- Weak passwords, unpatched software and careless remote access expose it to attack.
- A wrong time zone or a short retention period reduces its value.
- Equipment of different makes may not integrate fully.

### Relevance to the investigator

The search function allows a person to be followed from one camera to the next across many sites. The **audit log** shows who viewed, exported or deleted footage. The configuration explains why some footage does not exist. Before anything else is done, automatic overwriting of the relevant period must be prevented.

## The network

CCTV networks use the same technology as other computer networks. IP cameras connect to a nearby PoE switch, the switches connect to a core switch and firewall, and the recorders, storage and workstations lie behind it.

| Protocol or standard | Purpose |
|---|---|
| **RTSP** | Controls the streaming of video |
| **ONVIF** | Allows cameras, recorders and software of different makes to work together |
| **NTP** | Synchronises clocks |
| **HTTPS** | Provides encrypted access to settings |
| **DHCP** | Assigns network addresses automatically |

### Integration with other systems

| Linked system | Result |
|---|---|
| Access control | A forced door brings up the camera that covers it |
| Intrusion or fire alarm | The relevant camera is displayed and recorded |
| Analytics | Line crossing or a recognised plate becomes a searchable event |
| Point of sale | Each transaction is shown against the video of the counter |

Integration produces evidence that can be compared. A card used at 10:02 and a door camera showing a person at 10:02 support each other, **provided that both clocks have been checked**. A card identifies the card, and the video may show who carried it.

### Security

In 2016 the **Mirai** malware took control of very large numbers of cameras and recorders that still had their default passwords. The usual weaknesses are default or weak passwords, outdated firmware, devices exposed directly to the internet, unencrypted streams, and misuse by those with authorised access.

The usual controls are strong individual passwords, updates, a separate virtual network (VLAN) for cameras, a firewall, a virtual private network (VPN) for remote access, and audit logs. If footage is missing or altered, network intrusion is one of the explanations to be examined, alongside ordinary faults.

## Network topology

Topology describes how cameras, recorders, network equipment and monitoring stations are arranged and connected.

| Topology | Arrangement | Consequence |
|---|---|---|
| **Star** | All devices connect to a central switch | Easy to manage, but failure of the switch affects many devices |
| **Bus** | Devices share one backbone | A fault in the backbone disrupts communication. Uncommon in modern IP CCTV |
| **Ring** | Devices form a closed loop | A redundant ring can reroute traffic if one link fails |
| **Tree** | Cameras feed local switches, which feed a core switch | Easily extended, but failure of an upstream switch loses a whole branch |
| **Mesh** | Many interconnected paths | Resilient, but costly and complex |
| **Point-to-point** | Each camera is wired directly to the recorder | Simple and reliable, but needs much cable. Usual in small analogue systems |
| **Hybrid** | A combination of the above | Common in large institutions |

### Relevance to the examiner

The topology shows which camera recorded the incident, whether that camera feeds a DVR or an NVR, whether the recording is stored locally or remotely, and whether the cameras' clocks are synchronised.

**The camera often does not hold the original recording.** It may be on a DVR, an NVR, an SD card or a remote server, and its location should be established before any evidence is collected.

During documentation of the scene, a sketch of the topology should be drawn, the connections and labels photographed, and the channel of each camera noted.

| Recording arrangement | Where to look |
|---|---|
| Analogue cameras with a DVR | The disk of the DVR |
| IP cameras with an NVR | The NVR, and cards within the cameras |
| Cloud cameras | The provider, the account holder's devices and any local card |
