---
title: "How an AFIS works"
description: "From the ridge to the candidate list: capture, minutiae, matching and the examiner who decides."
sidebar:
  order: 10
---

A search that once occupied a clerk for days is now completed in minutes. The computer does not see a loop or a whorl as a person does. It sees a set of points, and asks how well one set can be placed over another.

> An Automated Fingerprint Identification System, or AFIS, is a computer system that captures fingerprints, converts them into numerical features, and searches these against a stored collection.

## Development

The first systems were made for the police, and the same method later reached banks, passports and telephones.

| Period | Event |
| --- | --- |
| **1890s** | Classification on paper, by the Henry system |
| **1960s and 1970s** | First research and prototype systems, in the United States, Britain, France and Japan |
| **1992** | FACTS in India |
| **1999** | The FBI's Integrated AFIS, or **IAFIS**, in the United States |
| **2007** | FACTS 5.0 |
| **2022** | **NAFIS** in India |

## From finger to figures

The process has the same stages in every system.

1. **Acquisition:** the print is taken with ink and scanned, or taken directly on a glass plate. The second method is called **livescan**.
2. **Compression:** the image is reduced for storage, in a way that preserves the ridges. **WSQ** is the usual format for images at 500 pixels per inch.
3. **Enhancement:** contrast is improved, and broken ridges are joined.
4. **Thinning:** each ridge is reduced to a line one pixel wide.
5. **Feature extraction:** ridge endings and bifurcations are located.
6. **Template:** the position, the **direction** and the type of each minutia are stored.
7. **Matching:** the template is compared with others, and each comparison receives a **similarity score**.

A full rolled print may contain more than one hundred minutiae. A latent print may offer only a dozen.

## The matcher

No two impressions of one finger are identical. The skin stretches, the finger turns, and a part may be missing. The matcher therefore looks for the **best fit**. It turns and moves one set of points over the other and counts those that agree within a tolerance.

- If the tolerance is **too strict**, a true partner may be missed. This is a **false negative**.
- If it is **too loose**, unrelated prints receive high scores. This is a **false positive**.

Every system is a compromise between the two.

## The candidate list

The output is a list in order of score, and the true source is not always first. For a latent print, the examiner studies each candidate in turn.

| Search | Quality of the images | Work of the examiner |
| --- | --- | --- |
| **Ten-print to ten-print** | Good on both sides | Little. The score is usually decisive for the search |
| **Latent to ten-print** | Poor on one side | Considerable. Minutiae may have to be marked by hand |
| **Latent to latent** | Poor on both sides | Greatest |

The conclusion is reached by **ACE-V**, and by a person.

## Why patterns differ

A matcher uses minutiae, but the pattern still helps to divide a collection. The type of pattern is decided before birth, by the **volar pads**. These are swellings on the fingertips of the foetus, which subside as the ridges form.

| Volar pad when ridges form | Usual pattern |
| --- | --- |
| Low | **Arch** |
| High and symmetrical | **Whorl** |
| Leaning to one side | **Loop** |

The minutiae are affected by small, local events of growth. This is why even **identical twins** have different fingerprints.

## Advantages and limits

The advantages are speed, the ability to search a scene print against millions of records, access from many places, and records that do not wear out. The limits are equally important.

- The search can find only a person whose prints **are in the collection**.
- A poor image gives a poor result.
- A large collection contains more **close non-matches**. A good score is less remarkable than it seems.
- The system is expensive, and needs trained staff, secure storage and exchange between agencies.
- Fingerprint records are personal data, and their use must be controlled by law.

The arrest of **Brandon Mayfield** in the United States in **2004** is the standard warning. A search returned his print as a candidate for a latent print from the Madrid train bombings, and examiners wrongly confirmed it. The print belonged to another man. The computer did not make that error. It offered a close candidate, and people were persuaded by it.

## Practice questions

1. Livescan means that prints are: (a) Developed with powder (b) Captured directly on a glass plate (c) Sent by post (d) Classified by the Henry system
2. A matcher that is too strict produces more: (a) False positives (b) False negatives (c) Whorls (d) Templates
3. A low volar pad usually produces: (a) An arch (b) A whorl (c) A double loop (d) An accidental
4. Why can the correct person be missing from a candidate list?

**Answers.** 1 (b); 2 (b); 3 (a); 4 the prints may not be in the collection, or the latent print may be too poor to receive a high score.

## References

- [The Fingerprint Sourcebook, Chapter 6: Automated Fingerprint Identification System](https://www.ojp.gov/pdffiles1/nij/225326.pdf), National Institute of Justice
- [A Review of the FBI's Handling of the Brandon Mayfield Case](https://oig.justice.gov/sites/default/files/archive/special/s0601/final.pdf), Office of the Inspector General
- [Central Finger Print Bureau](https://www.ncrb.gov.in/), National Crime Records Bureau
