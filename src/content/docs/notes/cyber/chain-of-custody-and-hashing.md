---
title: Chain of custody and hashing
description: What each one proves, and why you need both.
---

:::caution[Starter draft]
This note needs review by the site maintainer before you rely on it.
:::

**Chain of custody** records who held the evidence, when, where and why. **Hashing** helps show whether the data has changed. One does not replace the other.

## Chain of custody

A useful record includes:

- a unique ID and description, such as make, model and serial number
- the date, time and place of collection
- who collected it, and how it was sealed
- every transfer, with names, signatures, times and reasons
- where and how it was stored

## Hashing

A hash function turns data into a fixed-length value. Changing even one bit of the data should give a completely different value.

1. Connect the source through a write blocker where possible.
2. Create the forensic image and record its hash.
3. Hash the image again before and after analysis.
4. Compare the values and record the result.

| Algorithm | Length | Note |
|---|---|---|
| MD5 | 128 bits | Practical collisions exist |
| SHA-1 | 160 bits | Practical collisions exist |
| SHA-256 | 256 bits | Common choice today |

## What a matching hash does not prove

It does not show who created the data, who used the device, or whether the evidence was collected lawfully.

## In India

Section 63 of the Bharatiya Sakshya Adhiniyam, 2023 covers the admissibility of electronic records and the certificate that goes with them. It replaced Section 65B of the Indian Evidence Act, 1872. Read the current text on [India Code](https://www.indiacode.nic.in/).

## Quick revision

- Custody is about **people and handling**.
- Hashing is about **data integrity**.
- Work on a verified copy, not the original.
