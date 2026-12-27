---
title: "The instrument and the chopper"
description: "The path of the light, single and double beam designs, and how flame emission is removed."
sidebar:
  order: 3
---

An atomic absorption spectrophotometer has **five main parts**, placed in the order in which the light meets them.

| Order | Part | Function |
|---|---|---|
| 1 | **Radiation source** | Gives the resonance line of the element |
| 2 | **Chopper** | Breaks the light into pulses |
| 3 | **Atomiser** | Turns the sample into free atoms |
| 4 | **Monochromator** | Selects one line and rejects the rest |
| 5 | **Detector and read-out** | Converts light into an electrical signal and displays it |

## Path of the light

1. The **hollow cathode lamp** sends out the line spectrum of the element.
2. The **chopper**, a rotating shutter, interrupts the beam.
3. The beam crosses the **flame**, where atoms absorb part of it.
4. It passes through a **slit** to a **prism or grating**, which separates the wavelengths.
5. The chosen line falls on the **photomultiplier tube**.

The sample reaches the flame separately, drawn up from its beaker and mixed with fuel and air.

## The chopper

### The problem

The detector receives light from **two** sources: the lamp and the **flame itself**. Hot atoms in the flame emit at the **same wavelength** that is being measured, so the monochromator cannot remove this light. It would make the absorption seem smaller than it is.

### The solution

The chopper is placed **between the lamp and the flame**.

- Light from the lamp becomes **intermittent**, and gives a **pulsating current** in the detector.
- Light from the flame is not chopped, and gives a **steady current**.
- The amplifier is tuned so that **only the pulsating current** is amplified and recorded.

The absorption is thus measured **without interference** from light emitted by the flame. This is called **modulation** of the source. In many modern instruments the lamp is switched on and off electronically, which has the same effect.

## Single beam and double beam

| Feature | Single beam | Double beam |
|---|---|---|
| **Light path** | All the light passes through the flame | Part passes through the flame and part goes around it |
| **Drift of the lamp** | Not corrected | **Corrected**, since both beams change together |
| **Light reaching the detector** | More | Less |
| **Stability** | Needs time to warm up | Better |

A double beam does **not** correct for changes in the flame, because the reference beam does not cross it.

## Why a line source is needed

An atomic absorption line is extremely narrow, of the order of **0.002 to 0.005 nm**. An ordinary lamp with a continuous spectrum spreads its light over a much wider band, and the small part absorbed would hardly be noticed. A lamp that emits the **same narrow line** solves the problem. This was the key to Walsh's method.

Modern **high-resolution continuum source** instruments use a very bright xenon lamp with a high-resolution monochromator, so one lamp serves all elements.

## Practice questions

1. Draw a labelled diagram of an atomic absorption spectrophotometer.
2. Why can the monochromator not remove the light emitted by the flame?
3. Explain the action of the chopper.
4. What does a double beam correct, and what does it not correct?

## References

- D. A. Skoog, F. J. Holler and S. R. Crouch, *Principles of Instrumental Analysis*
- B. Welz and M. Sperling, *Atomic Absorption Spectrometry*
- [Atomic absorption spectrometry with graphite furnace](https://www.iitk.ac.in/che/PG_research_lab/pdf/resources/AAS-GTA-reading-material.pdf), IIT Kanpur reading material
