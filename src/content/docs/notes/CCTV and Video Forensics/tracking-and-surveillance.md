---
title: "Tracking, traffic and active surveillance"
description: "Tracking of people and vehicles, traffic monitoring, and the practice of live surveillance."
sidebar:
  order: 23
---

**Detection** establishes that an object is present at one moment. **Tracking** follows it through time, and sometimes from one camera to another.

## Forms of tracking

| Form | Function | Difficulty |
|---|---|---|
| **Indoor** | Follows people inside a building and recognises the same person on different cameras | People hidden from view, and crowding |
| **Outdoor** | Follows people and vehicles across large open areas | Changes in size, light and weather, and long distances |
| **PTZ auto-tracking** | One camera pans, tilts and zooms to follow a target unaided | Other areas may be left uncovered |
| **Behavioural** | Studies movement over time to separate normal from unusual conduct, such as running, fighting or a crowd scattering | |

### How tracking works

1. A person or vehicle is detected and given a **track number**.
2. The software predicts where it will be in the next frame.
3. The next detection is joined to the track by position, movement and appearance.
4. When the subject passes to another camera, **re-identification** compares clothing, size, colour or, for a vehicle, the number plate.

When two people cross, the numbers may be exchanged. This is an **identity switch**, and it can attach one person's route to another.

### Following a person across cameras

1. Map the cameras and what each can see.
2. Correct the clock of each.
3. Begin with the camera that recorded the incident, and work both forwards and backwards.
4. Look for features that persist, such as a bag, shoes, gait or damage to a vehicle.
5. Verify every link by eye, and record each gap in which the subject was out of view.
6. Set out the result as a timeline with a frame from each camera.

Similar clothing is a frequent cause of error. A person who enters a blind spot in a blue jacket is not necessarily the next person to leave it in one.

### PTZ auto-tracking

The camera locks on a target, estimates its position and speed, and sends itself commands that keep the target near the centre.

| Arrangement | Operation |
|---|---|
| **Single camera** | The PTZ camera detects and follows by itself |
| **Master and slave** | A fixed or panoramic camera keeps the whole view and directs the PTZ |
| **Sensor-linked** | Radar or a fence sensor gives the position |
| **Handover** | The target passes from one PTZ camera to the next |

While it follows one target, the camera records nothing else. It may lose the target, or follow the wrong person. The tracking log explains when and why it moved.

At night, for instance, a PTZ camera may follow a person who has crossed a restricted line, while the system logs their path for later review.

## Traffic monitoring

Traffic systems count and classify vehicles and may estimate their speed. They detect congestion and help to control signals. They also detect danger, including wrong-way driving, vehicles stopped where they should not be, erratic movement and accidents. Number plate recognition is added for enforcement and to find vehicles of interest.

An **intelligent traffic management system (ITMS)** joins plate recognition, red-light and speed cameras, PTZ cameras, adaptive signals and message boards in one control centre. In India such systems are linked with e-challan services and the VAHAN registration database.

### Use in the investigation of collisions and offences

| Question | What the footage may provide |
|---|---|
| How did the collision occur? | The sequence before, during and after it |
| What did the signal show? | The phase of the light at the moment of entry |
| How fast was the vehicle travelling? | An estimate from a known distance and the time between frames |
| Which vehicle left the scene? | Its plate, route and visible damage at later cameras |

### Estimating speed

> **Speed = distance travelled ÷ time taken**

Suppose that a car covers 10 m between two road markings in 15 frames, in a recording at 25 frames per second. The time is 15 ÷ 25 = 0.6 s, and the speed is 10 ÷ 0.6 = 16.7 m/s, or **60 km/h**.

If the car's position could be out by one frame, the time lies between 0.56 and 0.64 s, and the speed between about 56 and 64 km/h. The range should be reported. The method fails altogether if the frames were not evenly spaced, so the true frame interval must be checked first. The distance is measured at the scene, along the path of the vehicle.

## Passive and active surveillance

In active surveillance the footage is watched and analysed **as it is captured**, so that people can intervene at once.

| | Passive | Active |
|---|---|---|
| **Timing** | Reviewed after the event | Observed as it happens |
| **Objective** | Evidence and record | Prevention and rapid response |
| **Response** | Delayed | Immediate |
| **Staff** | Few | Trained operators and a response team |
| **Example** | A shop recorder examined after a theft | A city command centre |

### Methods of active monitoring

| Method | Operation |
|---|---|
| Control room | Operators watch live feeds on a video wall |
| Analytics | Software raises alerts, so that operators attend to flagged events |
| Remote monitoring | Authorised staff watch securely from another place |
| PTZ tracking | An operator or the camera itself follows a target |
| Alarm verification | An alarm or door event brings up the relevant camera |
| Patrol support | Live footage guides staff on the ground |
| Virtual patrol | An operator checks a set list of cameras at fixed intervals |
| Audio warning | An operator addresses an intruder through a loudspeaker |
| Camera health | Loss of video, obstruction or movement of a camera raises an alert |

If someone crosses a virtual line at a restricted laboratory entrance after 8 pm, the feed appears on the operator's screen at once.

The staffing and records of a control room are described in the note on [monitoring stations](../monitoring-stations/).
