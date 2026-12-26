---
title: "Number plate and face recognition"
description: "The operation of ANPR and face recognition, and the need to verify every result."
sidebar:
  order: 12
---

Both technologies compare something seen on video with a database, and both can be wrong. A match is therefore a **lead to be verified** and not a final identification.

## Number plate recognition

Automatic number plate recognition (ANPR or ALPR) locates a vehicle's plate in an image and reads it by **optical character recognition (OCR)**.

1. **Capture.** A camera, often with infrared light, takes the image. Plates reflect this light back strongly.
2. **Localisation.** The plate is found within the frame.
3. **Segmentation.** The characters are separated from one another.
4. **OCR.** The characters are converted to text.
5. **Matching.** The text is compared with a database, such as a list of stolen vehicles.

It is used at tolls and in parking, traffic enforcement and access control, and to find vehicles that were stolen or used in a crime.

Performance is degraded by dirty, damaged, hidden, angled or non-standard plates, and by high speed, motion blur, poor light and glare. The automated reading must always be checked against the image itself.

## Face recognition

Face recognition identifies or verifies a person from their facial features.

1. **Detection.** The face is located in the frame.
2. **Alignment.** Differences of pose and size are corrected.
3. **Feature extraction.** The face is converted into a set of numbers, called an embedding.
4. **Matching.** The embedding is compared with those in a database.

| Task | Question | Comparison |
|---|---|---|
| **Verification** | Is this the person they claim to be? | One to one (1:1) |
| **Identification** | Who is this? | One to many (1:N) |

The Danish football club Brøndby, for example, introduced face recognition at its stadium in 2019 to identify people banned from its matches.

## Sources of error in face recognition

Accuracy falls with pose, poor light, low resolution and covered faces. False matches occur, and their rate can differ between groups of people, an effect known as **demographic bias**.

## References checked

- NIST: [Face Recognition Vendor Test, Part 3: Demographic Effects](https://nvlpubs.nist.gov/nistpubs/ir/2019/NIST.IR.8280.pdf)
- EDRi: [Danish DPA approves automated facial recognition](https://edri.org/our-work/danish-dpa-approves-automated-facial-recognition/)
