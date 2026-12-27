---
title: "Mass analysers: quadrupole and ion trap"
description: "What a mass analyser must do, and how oscillating fields select one m/z at a time."
sidebar:
  order: 10
---

The mass analyser, or **ion separator**, is described as the **heart of the mass spectrometer**. It receives the ions and separates them by their **mass-to-charge ratio**.

## Requirements of a good analyser

| Property | Meaning |
|---|---|
| **Mass range** | The lowest and highest m/z that can be measured |
| **Transmission** | The proportion of ions that reach the detector. It should be high |
| **Speed** | How quickly a spectrum is recorded |
| **Mass accuracy** | How close the measured m/z is to the true value |
| **Resolution** | The ability to separate ions of nearly equal m/z |

> Resolution R = m ÷ Δm

**Example.** An analyser that just separates m/z 500 from m/z 501 has a resolution of 500 ÷ 1 = **500**.

## Types of mass analyser

- Quadrupole
- Quadrupole ion trap
- Time of flight (TOF)
- Magnetic sector, **single** or **double** focusing
- Ion cyclotron resonance (ICR)

## Quadrupole mass analyser

It consists of **four parallel rods**. Opposite rods are joined in pairs, and each pair carries a **direct current (DC)** voltage with a **radiofrequency (RF)** voltage added to it.

### How it separates ions

1. Ions enter through the **source slit** and travel along the space between the rods.
2. The changing field makes them **oscillate** in a complex path.
3. At a given setting, only ions of **one m/z** have a **stable** path. These are the **resonant ions**, and they pass through the exit slit to the detector.
4. All other ions, the **non-resonant ions**, have an **unstable** path. They swing outwards, strike the rods and are lost.

### Scanning

To record a spectrum, the DC and RF **voltages are raised together** while their **ratio is kept constant**. Ions of increasing m/z then reach the detector one after another.

### Advantages and limitations

| Advantages | Limitations |
|---|---|
| Compact, robust and fairly inexpensive | Resolution is low, about one mass unit |
| Scans quickly, so it suits GC and LC | Limited mass range |
| Good for measuring quantity | Ions are lost during a full scan |

A quadrupole is therefore called a **mass filter**. It may also be fixed on a few chosen values, a mode called **selected ion monitoring (SIM)**, which gives greater sensitivity.

## Triple quadrupole

Three quadrupoles are placed in a row for **MS/MS**.

| Stage | Function |
|---|---|
| **Q1** | Selects one ion, the **precursor** |
| **q2** | Breaks it by collision with a gas |
| **Q3** | Selects one of the fragments, the **product ion** |

This arrangement is very selective and is widely used in **forensic toxicology**.

## Quadrupole ion trap

The ion trap, or **quadrupole ion storage** analyser, uses a **ring electrode** and two **end caps**.

1. Ions of all m/z are **stored** together for a short time in the oscillating field.
2. The field is then **scanned**.
3. Ions of each m/z become unstable in turn, leave the trap, and reach the **detector**.

It is small and sensitive, and can perform several stages of fragmentation (**MSⁿ**) in the same space. If too many ions are stored they repel one another and accuracy suffers. This is the **space-charge effect**.

## The two compared

| Feature | Quadrupole | Ion trap |
|---|---|---|
| **Principle** | Lets one m/z **pass through** | **Stores** all, then ejects each in turn |
| **Electrodes** | Four rods | One ring and two end caps |
| **MS/MS** | Needs three in a row | Possible in one trap |
| **Strength** | Quantity | Structure |

## Practice questions

1. Why is the mass analyser called the heart of the instrument?
2. Distinguish between resonant and non-resonant ions.
3. How is a mass scan carried out in a quadrupole?
4. Explain the working of a quadrupole ion trap.

## References

- E. de Hoffmann and V. Stroobant, *Mass Spectrometry: Principles and Applications*
- [Simulation of ion trajectories through the mass filter of a quadrupole mass spectrometer](https://www.liverpool.ac.uk/media/livacuk/massspectrometry/pdfs/Simulation,of,ion,trajectories,through,the,mass,filter,of,a,quadrupole,mass,spectrometer.pdf), University of Liverpool
- D. A. Skoog, F. J. Holler and S. R. Crouch, *Principles of Instrumental Analysis*
