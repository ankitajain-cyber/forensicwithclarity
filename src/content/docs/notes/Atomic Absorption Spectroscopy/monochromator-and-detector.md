---
title: "Monochromator and detector"
description: "How atomic absorption spectroscopy selects one line with a monochromator and turns it into a signal."
sidebar:
  order: 8
---

The light that leaves the flame still contains **several lines** from the lamp, together with light from the flame. One line must be selected and measured.

## Monochromator

The monochromator **selects a given absorbing line** from the spectral lines given out by the hollow cathode lamp. It must provide a **narrow band width**, so that the chosen line is separated from unwanted lines close to it.

### Parts

| Part | Function |
|---|---|
| **Entrance slit** | Admits a narrow beam |
| **Mirror or lens** | Makes the rays parallel |
| **Prism or grating** | Spreads the light into its wavelengths |
| **Exit slit** | Lets only the chosen line pass |

### Prism and grating

| Feature | Prism | Grating |
|---|---|---|
| **Principle** | Refraction | Diffraction and interference |
| **Dispersion** | Changes with wavelength | Nearly uniform |
| **Present use** | Older instruments | Almost all modern instruments |

### Slit width

- A **narrow** slit separates close lines but admits **less light**, so the reading is noisier.
- A **wide** slit admits more light but may also let in **unwanted lines**. These are not absorbed, so the absorbance is lowered and the calibration curve bends.

The best setting is the **widest slit that still isolates the line**.

## Detector

### Photomultiplier tube

The photomultiplier tube (**PMT**) is the most common and suitable detector. It is stable when used with a **stable power supply**.

1. Light from the monochromator strikes a photosensitive surface, the **photocathode**.
2. The photocathode releases electrons **in proportion to the intensity** of the light.
3. The electrons are accelerated to a series of **dynodes**, and each releases several more.
4. The amplified current gives a strong, measurable **signal**.

A PMT must not be exposed to bright light while its voltage is on, since this can damage it.

### Other detectors

| Detector | Feature |
|---|---|
| **Silicon photodiode** | Small and robust, with less gain |
| **CCD or CMOS array** | Records many wavelengths together. Used in advanced instruments |

## Correction for the lamp

The output of the lamp may drift. In some instruments **additional filters and detectors** monitor the lamp and compensate for the change. The **double beam** arrangement serves the same purpose.

## Read-out

The output of the detector is amplified by a circuit tuned to the **modulated** light of the source. Since absorbance is a logarithm, the instrument converts the reading before displaying it.

- **Flame** work gives a **steady** signal, which is averaged over a few seconds.
- **Furnace** work gives a **brief peak**. Its height or area is measured.

## Practice questions

1. What is the function of the monochromator in AAS?
2. State the effect of a slit that is too wide.
3. Explain the working of a photomultiplier tube.
4. Name two detectors other than the PMT.

## References

- D. A. Skoog, F. J. Holler and S. R. Crouch, *Principles of Instrumental Analysis*
- B. Welz and M. Sperling, *Atomic Absorption Spectrometry*
- [Atomic absorption spectrometry with graphite furnace](https://www.iitk.ac.in/che/PG_research_lab/pdf/resources/AAS-GTA-reading-material.pdf), IIT Kanpur reading material
