---
title: "Time of flight, magnetic sector and ICR"
description: "Sorting ions by speed, by curvature and by frequency."
sidebar:
  order: 11
---

These analysers rest on simple physics. One measures **time**, one measures the **curve** of a path, and one measures **frequency**.

## Time of flight

In a time-of-flight (TOF) analyser the ions are separated **without a magnetic field**.

### Principle

All ions receive the **same accelerating voltage**, so ions of equal charge gain the **same kinetic energy**. A lighter ion must then travel **faster** than a heavier one.

> zeV = ½mv², so t = L × √(m ÷ 2zeV)

Here *V* is the accelerating voltage and *L* is the length of the flight tube. The ions reach the detector in **increasing order of m/z**: the lightest first and the heaviest last.

### Parts

| Part | Function |
|---|---|
| **Sample plate** | Holds the sample at about **+20,000 V** |
| **Laser** | Forms the ions in a pulse |
| **Grid** | Marks the end of the short **acceleration region** |
| **Flight tube** | A **field-free** region in which the ions drift at constant speed |
| **Detector** | Records the time of arrival |

### Worked example

The time depends on the **square root** of m/z. If an ion of m/z 100 takes 5 µs, an ion of m/z 400 takes 5 × √4 = **10 µs**.

### Improving the resolution

Ions of the same m/z do not all start with exactly the same energy, so their peak is broadened. A **reflectron**, or ion mirror, corrects this. Faster ions travel deeper into the mirror and take a longer path, so ions of equal m/z reach the detector together.

| Advantages | Limitations |
|---|---|
| Very high mass range | Needs a pulsed source |
| Records a whole spectrum at once | Needs very fast electronics |
| Fast, with good transmission | A simple linear tube has modest resolution |

## Magnetic sector

Accelerated ions enter a **magnetic field** at right angles to their path and are bent into a **circular arc**.

> m/z = B²r²e ÷ 2V

*B* is the strength of the field, *r* the radius of the path and *V* the accelerating voltage.

- **Light** ions are bent **more** than heavy ions of the same charge.
- Only ions of the right m/z follow the curve of the tube to the **exit slit**.
- The spectrum is scanned by changing **B** or **V**.

### Single and double focusing

| Type | Construction | Resolution |
|---|---|---|
| **Single focusing** | Magnetic sector only. Corrects differences in **direction** | Lower |
| **Double focusing** | Magnetic sector with an **electric sector**. Corrects differences in **direction and energy** | High |

A double-focusing instrument can measure mass so precisely that the **elemental formula** may be worked out. It is large and expensive.

## Ion cyclotron resonance

In ion cyclotron resonance (ICR), ions are held in a strong magnetic field, where they move in **circles**. The **frequency** of the circle depends on m/z.

- Light ions circle at a **higher** frequency than heavy ions.
- The circling ions induce a small current in the walls of the cell, which is recorded.
- A **Fourier transform** converts the signal into a mass spectrum. The method is then called **FT-ICR**.

It gives the highest resolution of the common analysers, but needs a **superconducting magnet** and is very costly.

## The analysers compared

| Analyser | Separates by | Resolution | Particular strength |
|---|---|---|---|
| **Quadrupole** | Stability of path | Low | Small, quick and economical |
| **Ion trap** | Stability in a trap | Low to medium | MSⁿ in one space |
| **Time of flight** | Time of arrival | Medium to high | Very high mass range |
| **Magnetic sector** | Radius of the curve | High, if double focusing | Precise mass |
| **FT-ICR** | Frequency | Very high | Highest resolution |

## Practice questions

1. Explain the principle of the time-of-flight analyser.
2. If m/z 100 arrives after 6 µs, when does m/z 900 arrive? (Answer: 18 µs)
3. What is the function of a reflectron?
4. Distinguish between single-focusing and double-focusing instruments.

## References

- E. de Hoffmann and V. Stroobant, *Mass Spectrometry: Principles and Applications*
- J. H. Gross, *Mass Spectrometry: A Textbook*
- D. A. Skoog, F. J. Holler and S. R. Crouch, *Principles of Instrumental Analysis*
