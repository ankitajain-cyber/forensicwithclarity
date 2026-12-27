---
title: "Measurement and calibration"
description: "From the blank to the final concentration, with worked examples."
sidebar:
  order: 9
---

AAS does not give a concentration directly. The absorbance of the sample is compared with that of **standards** of known concentration.

## Preparing the sample

1. **Solids and tissues** are digested, usually with **nitric acid**, to destroy organic matter and bring the metal into solution.
2. The solution is **filtered** and made up to a known **volume**.
3. It is **diluted** if the reading falls beyond the standards.
4. A **reagent blank** is carried through every step.

Only high-purity acids and acid-washed plastic or glassware are used, because traces of metal are found almost everywhere.

## Procedure

1. Fit the correct **lamp**, let it warm up, and select the **wavelength** and slit.
2. Light the flame and align the burner.
3. Spray the **blank** solution and adjust the instrument to **zero absorbance**, or **100% transmittance**.
4. Spray the **standards** and record their absorbance.
5. Spray the **sample**. Its ground state atoms absorb part of the light, so **less light** reaches the photomultiplier tube and the **absorbance rises**.
6. **Tabulate** the readings.
7. Plot a **standard graph** and read the concentration of the sample from it.

## Standard graph

| Standard, ppm | Absorbance |
|---|---|
| 0 | 0.00 |
| 1.0 | 0.11 |
| 2.0 | 0.22 |
| 3.0 | 0.33 |
| 4.0 | 0.44 |

**Example.** The sample reads 0.275. The slope is 0.11 per ppm, so the solution contains 0.275 ÷ 0.11 = **2.5 ppm**. If the sample had been diluted ten times, the original contained 2.5 × 10 = **25 ppm**.

### Rules for a reliable graph

- Use a blank and **at least three standards**. More are better.
- The sample must lie **within** the range of the standards.
- Prepare the standards in the **same acid and matrix** as the sample.
- Run a **check standard** at intervals to detect drift.

At high concentration the graph **bends towards the concentration axis**. The sample should then be diluted, not read from the curved part.

## Method of standard addition

When the matrix affects the signal and cannot be copied, the standard is added **to the sample itself**.

1. Equal portions of the sample are taken.
2. Increasing, known amounts of the metal are added to all but one.
3. All are made up to the same volume and measured.
4. The line is extended back to **zero absorbance**. The distance from the origin gives the concentration.

**Example.** The sample alone reads 0.20, and with 1.0 ppm added it reads 0.30. The slope is 0.10 per ppm, so the sample contains 0.20 ÷ 0.10 = **2.0 ppm**.

## Expressing the limits

| Term | Meaning |
|---|---|
| **Sensitivity (characteristic concentration)** | The concentration that absorbs 1% of the light, an absorbance of 0.0044 |
| **Limit of detection** | The smallest amount that can be told apart from the blank, commonly three times the standard deviation of the blank divided by the slope |
| **Limit of quantification** | The smallest amount that can be measured with acceptable precision, commonly taken as ten times the standard deviation divided by the slope |

## Quality control

- **Reagent blank**: detects contamination.
- **Duplicate samples**: show precision.
- **Certified reference material**: shows accuracy.
- **Spiked sample**: a known amount is added, and the percentage recovered is calculated.

## Practice questions

1. Why is a blank sprayed before the sample?
2. A sample diluted 5 times reads 0.33 on the graph above. Find the original concentration. (Answer: 15 ppm)
3. When is the method of standard addition used?
4. Distinguish between limit of detection and limit of quantification.

## References

- D. A. Skoog, F. J. Holler and S. R. Crouch, *Principles of Instrumental Analysis*
- B. Welz and M. Sperling, *Atomic Absorption Spectrometry*
- [Atomic absorption spectrometry with graphite furnace](https://www.iitk.ac.in/che/PG_research_lab/pdf/resources/AAS-GTA-reading-material.pdf), IIT Kanpur reading material
