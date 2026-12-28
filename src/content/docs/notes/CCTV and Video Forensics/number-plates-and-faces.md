---
title: "Number plate and face recognition"
description: "The operation of ANPR and face recognition, and the need to verify every result."
sidebar:
  order: 21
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

Performance is degraded by dirty, damaged, hidden, angled or non-standard plates, and by high speed, motion blur, poor light and glare. The automated reading must always be checked against the image itself. Characters of similar shape, such as **O and 0, B and 8, I and 1, S and 5**, are easily exchanged. The result may look like a perfectly valid number that belongs to someone else.

In India, the **High Security Registration Plate** has a standard form, which makes automatic reading easier.

### What a reading can and cannot show

| It can support | It cannot show |
|---|---|
| That a vehicle bearing a certain plate passed a place at a certain time | That the plate belonged to that vehicle |
| A route, from successive cameras | Who was driving |
| Agreement or conflict with an alibi | The correct time, unless the clock was checked |

**Cloned plates** are detected by comparing the make, model and colour in the picture with the registration record. The original pictures and logs are preserved with the text. The reading and its confidence are reported, together with the result of the visual check.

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

### Detection and recognition

Face **detection** finds a face and draws a box. It needs no database. Face **recognition** compares that face with others and gives a score. In live video, the software usually follows a face through several frames and selects the best before comparing it.

The Danish football club Brøndby, for example, introduced face recognition at its stadium in 2019 to identify people banned from its matches.

## Sources of error in face recognition

Accuracy falls with pose, poor light, low resolution and covered faces. False matches occur, and their rate can differ between groups of people, an effect known as **demographic bias**. The quality of the reference photograph and the ageing of the person also matter.

| Term | Meaning |
|---|---|
| **False match rate** | How often different people are wrongly matched |
| **False non-match rate** | How often the same person is missed |
| **Threshold** | The score above which a match is declared |
| **Candidate list** | The closest entries, given to an examiner for review |

A lower threshold misses fewer people and names more of the wrong ones.

## Use in an investigation

1. Treat the result as a lead, and never as proof of identity.
2. Use the best original frames, and record their quality.
3. Record the software, version, threshold, score and the full candidate list.
4. Have the comparison made by a trained examiner, feature by feature. FISWG publishes guidance on this method.
5. Look for independent support, such as clothing, location, telephone records and witnesses.

## Law and ethics

In *K.S. Puttaswamy v. Union of India* (2017), the Supreme Court recognised privacy as a fundamental right. The **Digital Personal Data Protection Act, 2023** governs digital personal data, with exemptions that include certain functions of the State. The chief concerns are surveillance on a mass scale, unequal error rates, arrests made on a false match, and the difficulty of explaining how the software reached its result.

## References checked

- NIST: [Face Recognition Vendor Test, Part 3: Demographic Effects](https://nvlpubs.nist.gov/nistpubs/ir/2019/NIST.IR.8280.pdf)
- EDRi: [Danish DPA approves automated facial recognition](https://edri.org/our-work/danish-dpa-approves-automated-facial-recognition/)
