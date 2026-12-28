---
title: "Crowds, loitering and behaviour"
description: "Estimation of crowds, detection of loitering and unusual conduct, and the caution each requires."
sidebar:
  order: 22
---

The functions described here do not ask what an object is. They ask how many people are present, how long they have stayed and whether their movement is usual. The answers are estimates and call for more care than a simple detection.

## Crowd analysis

| Method | How it works | Suited to |
|---|---|---|
| **Counting detections** | Each head or body is found and counted | Small and moderate groups |
| **Density estimation** | A network estimates how many people occupy each part of the picture, and the parts are added | Dense crowds in which individuals cannot be separated |
| **Line or zone counting** | People crossing a line are counted in each direction | Occupancy of an enclosed place |
| **Analysis of movement** | The direction and speed of flow are measured | Detection of sudden dispersal, counter-flow or congestion |
| **Heat map** | Presence is accumulated over a period | Planning |

### Public safety

The purpose is to give warning while there is still time to act. A station platform may be closed when it approaches capacity. Rising density together with opposing flows is a recognised danger sign, because serious crushes usually arise from pressure and obstruction. Such systems are used in India at large religious gatherings, including the Kumbh Mela.

### Inquiry after an event

Footage may show how a crush or riot developed, where it began and when it grew. Counts taken at intervals give an objective record beside the recollection of witnesses.

### Limits

People near the camera hide those behind them, and distant people are small. A low camera makes both problems worse. A method developed on one scene may perform poorly on another. **A crowd figure should therefore be given as a range**, with the method and the time of the frame.

## Loitering

Loitering detection reports a person or vehicle that stays within a zone beyond a set time.

1. The operator draws a zone on the picture.
2. A limit is set, for example 60 seconds.
3. Each person who enters is tracked.
4. If the time spent exceeds the limit, an alert is raised with a picture.

It is used at ATMs, rear entrances, car parks and railway tracks. If the track is broken, for instance when another person passes in front, the timer may begin again and a long stay may go unreported.

Waiting for a friend, a bus or a lift is loitering in this technical sense. The word describes a **duration**, and no more.

## Behaviour analysis

| Approach | Basis |
|---|---|
| **Rules** | The operator defines what is of interest, such as crossing a line in one direction |
| **Learned normality** | The system learns the usual activity of a scene and reports departures from it |
| **Pose and action** | The positions of the limbs are estimated to recognise falling, fighting or raised hands |

Conduct commonly sought includes:

- running where people usually walk
- movement against the flow
- sudden gathering or scattering
- fighting, or a person falling
- **tailgating**, in which one person follows another through a controlled door
- repeated visits to the same place

**What is unusual depends on place and time.** Running is ordinary in a park and notable in a bank.

## Ethical concerns

A system that reports "suspicious" conduct may direct attention repeatedly to those who spend more time in public places, such as street vendors, young people and the homeless. It may discourage lawful assembly. An operator who trusts the software too readily may see in the footage only what the alert has suggested.

## Forensic use

1. Record the zone, limit, rule, software and version.
2. View the whole sequence in the original footage, including what came before the alert.
3. Describe the conduct in plain terms: "the person stood near the machine for eleven minutes", and not "the person was surveying the machine".
4. Seek other evidence before drawing any inference about intention.
5. State the possibility of false and missed alerts.
