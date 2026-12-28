---
title: "The future of video analytics"
description: "Emerging methods in video analytics, and the safeguards needed before their results are used as evidence."
sidebar:
  order: 24
---

Video analytics is moving from alarms that report movement to systems that describe a scene in words. For the forensic examiner each advance raises the same question: **can the result be tested and explained in court?**

## Emerging methods

| Development | What it makes possible |
|---|---|
| **Processing within the camera** | Immediate alerts, with only events and metadata sent over the network |
| **Foundation models** | Recognition of many objects and actions with little additional training |
| **Vision-language models** | Search in ordinary words, such as "a man in a blue jacket near Gate 3" |
| **Tracking across a city** | A person or vehicle followed through many cameras |
| **Sensor fusion** | Video combined with sound, radar, thermal imaging and door records |
| **Forecasting** | Warning that a crowd is likely to exceed a safe density |
| **Synthetic training data** | Preparation for rare events for which few real recordings exist |
| **Automatic redaction** | Faces of uninvolved people blurred before disclosure |

## Protecting authenticity

As fabricated video improves, it becomes harder to judge a recording by its appearance. The response is to establish its **origin** instead.

- A camera or recorder may apply a **digital signature** to a recording when it is made.
- Standards such as **C2PA** attach a signed history of how a file was made and changed.
- Detection software looks for traces of synthesis, though it must keep pace with new methods of fabrication.

A valid signature shows that a file has not changed since it was signed. It does not show that the scene before the camera was genuine. The absence of a signature proves nothing, since most recordings have none.

## Risks

| Risk | Reason for concern |
|---|---|
| **Unreliable performance** | A system accurate in one place may fail in another light or at another angle |
| **Unequal error** | Mistakes may fall more heavily on some groups |
| **Lack of explanation** | The operator may be unable to say why an alert was raised |
| **Invented detail** | Restoration of an image may supply features that were never recorded |
| **Excessive reliance** | A confident output may end an inquiry that should continue |
| **Mass surveillance** | A search across a whole city touches everyone in it |
| **Attack** | Connected cameras and models are themselves targets |
| **Accountability** | It may be unclear who answers for a wrong alert |

## Safeguards

1. **Local testing.** The system is tried in the conditions in which it will be used, and its errors are published.
2. **Human decision.** No arrest or accusation rests on an automated result alone.
3. **Records.** The software, version, settings and output are preserved.
4. **Law.** Use is authorised, limited in purpose and consistent with the right to privacy and the Digital Personal Data Protection Act, 2023.
5. **Return to the original.** Every finding is verified in the source footage.

The last of these does not change with the technology. The evidence is the recording. The analysis is a means of finding the part that matters.
