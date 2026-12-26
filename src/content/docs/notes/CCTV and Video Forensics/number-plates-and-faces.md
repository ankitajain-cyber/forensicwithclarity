---
title: "Number plate and face recognition"
description: "How ANPR and face recognition work, and why results must be checked."
sidebar:
  order: 12
---

Both compare something seen on video with a database. Both can be wrong, so a match is a **lead to be checked**, not a final identification.

## Number plate recognition (ANPR or ALPR)

Automatic number plate recognition finds a vehicle's plate in an image and reads it using **optical character recognition (OCR)**.

1. **Capture:** a camera, often with infrared light, takes the image. Plates reflect this light back strongly.
2. **Localisation:** the plate is found in the frame.
3. **Segmentation:** each character is separated.
4. **OCR:** the characters are turned into text.
5. **Matching:** the text is compared with a database, such as a list of stolen vehicles.

**Uses:** tolls, parking, traffic enforcement, access control, and finding stolen vehicles or vehicles used in a crime.

**Limitations**

- Dirty, damaged, hidden, angled or non-standard plates
- High speed, motion blur, poor light and glare

Always check the automated reading against the actual image.

## Face recognition

Identifies or verifies a person from their facial features.

1. **Detection:** find the face in the frame.
2. **Alignment:** correct for pose and size.
3. **Feature extraction:** turn the face into a set of numbers (an embedding).
4. **Matching:** compare it with a database.

| Type | Question | Comparison |
|---|---|---|
| **Verification** | Is this the person they claim to be? | One to one (1:1) |
| **Identification** | Who is this? | One to many (1:N) |

**Example:** the Danish football club Brøndby introduced face recognition at its stadium in 2019, to identify people banned from its matches.

**Forensic caution**

- Accuracy falls with pose, poor light, low resolution and covered faces.
- False matches happen, and their rate can differ between groups of people (demographic bias).

## Points checked against

- NIST: [Face Recognition Vendor Test, Part 3: Demographic Effects](https://nvlpubs.nist.gov/nistpubs/ir/2019/NIST.IR.8280.pdf)
- EDRi: [Danish DPA approves automated facial recognition](https://edri.org/our-work/danish-dpa-approves-automated-facial-recognition/)
