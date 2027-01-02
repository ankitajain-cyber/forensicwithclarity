---
title: "Numerical aperture and resolving power"
description: "How fine a detail a microscope can show, the formulas for it, oil immersion, and why more magnification does not help."
sidebar:
  order: 2
---

A cheap toy microscope may promise a magnification of 1,200 times and show nothing but a large blur. The value of an instrument lies in its **resolution**, which is the **smallest distance between two points that can still be seen as two**. Magnification only makes that detail large enough for the eye.

## Three separate qualities

| Quality | Meaning | Depends on |
| --- | --- | --- |
| **Magnification** | How many times larger the image is | Focal lengths |
| **Resolution** | How fine a detail is shown | Wavelength and numerical aperture |
| **Contrast** | How far the object differs from its background | Staining, light and method |

**Resolving power** is the reciprocal of the smallest distance. A **small** limit of resolution means a **high** resolving power.

## Numerical aperture

The **numerical aperture**, NA, states how wide a cone of light an objective can take in.

> NA = n sin θ

- **n** is the refractive index of the medium between the specimen and the lens.
- **θ** is **half** the angle of the cone that enters the lens.

Since sin θ cannot be more than 1, a **dry** objective in air cannot exceed an NA of 1. In practice it reaches about **0.95**.

**Example.** An objective takes in a cone of 60° in air. Half the angle is 30°, and NA = 1 × 0.5 = **0.50**.

| Objective | Usual NA |
| --- | --- |
| 4× | 0.10 |
| 10× | 0.25 |
| 40× dry | 0.65 |
| 100× oil | 1.25 to 1.40 |

## The limit of resolution

Light is diffracted at the lens, so a point becomes a small [Airy disc](../../optics/diffraction/). Two points can be separated only if their discs are far enough apart.

| Formula | Conditions |
| --- | --- |
| **d = λ ÷ 2 NA** | **Abbe**, 1873, with a condenser of equal aperture |
| **d = 0.61 λ ÷ NA**, which is the same as **1.22 λ ÷ 2 NA** | **Rayleigh's** criterion |
| d = 1.22 λ ÷ (NA of objective + NA of condenser) | When the two differ |

**Example.** Green light of 550 nm is used with an objective of NA 1.4. By Rayleigh's formula d = 0.61 × 550 ÷ 1.4 = **240 nm**, or about 0.24 µm. By Abbe's it is 196 nm.

Hence the rule that a light microscope cannot separate details closer than about **0.2 µm**. Mitochondria and bacteria can be seen. Most viruses and the double layer of a membrane cannot.

## Ways to improve it

1. **Shorter wavelength.** Blue light shows finer detail than red. Ultraviolet does better still, and electrons very much better.
2. **Larger angle.** The front lens is wide and very close to the specimen.
3. **Higher refractive index** in the gap: **immersion**.
4. **Condenser** opened to match the objective, and correctly raised.

### Oil immersion

Glass has an index of 1.52. In a dry system, rays that leave the cover glass at a steep angle bend away from the normal or are totally reflected. They never reach the lens. **Immersion oil** has an index of about **1.515**, almost equal to that of glass. The rays go straight on, and a wider cone enters.

**Example.** At θ = 67°, sin θ = 0.92. In air NA is 0.92. In oil it is 1.515 × 0.92 = **1.39**. The limit falls by a third.

Oil is used only with an objective marked for it. A dry objective is spoiled by oil, and an oil objective gives a poor image without it.

## Useful and empty magnification

> Useful magnification = 500 to 1,000 × NA

With an NA of 1.4 the useful limit is about **1,400 times**. Anything beyond is **empty magnification**: the image grows, and no further detail appears.

**Example.** A 10× objective of NA 0.25 supports up to 250 times in total. An eyepiece of 25× reaches that limit. A 40× eyepiece would give 400 times, of which the last part is empty.

## What is lost

A high numerical aperture has its price.

| When NA rises | Result |
| --- | --- |
| Resolution | Better |
| Brightness | Greater |
| Depth of field | **Smaller** |
| Working distance | Usually **smaller** |

An examiner therefore begins with the lowest power, finds the area and then moves up step by step.

### The iris diaphragm

- **Wide open:** the best resolution, but glare and little contrast.
- **Nearly closed:** more contrast and depth, but diffraction blurs the detail.
- As a rule, the diaphragm is set to about **two thirds to three quarters** of the aperture of the objective.

It is not meant for controlling the **brightness**. That is done with the lamp or a grey filter.

## Instruments in order

| Instrument | Limit of resolution, about |
| --- | --- |
| Unaided eye | 0.1 mm |
| Compound light microscope | 0.2 µm, or 200 nm |
| Scanning electron microscope | 1 to 10 nm |
| Transmission electron microscope | 0.1 to 0.2 nm |

In increasing order of **resolving power**: **compound, scanning electron, transmission electron**. Polarising and fluorescence microscopes are light microscopes too. Their strength is contrast, and in an ordinary instrument their limit is set by the same formula. An examination has placed them in the order compound, polarising, fluorescence, SEM and TEM.

**Super-resolution** methods, honoured with the Nobel Prize for Chemistry in **2014**, pass below 0.2 µm by switching fluorescent molecules on and off.

## Practice questions

1. An objective in air accepts a cone of 90°. Its NA is about: (a) 0.50 (b) 0.71 (c) 0.90 (d) 1.00
2. The purpose of immersion oil is to: (a) Clean the lens (b) Cool the slide (c) Raise the refractive index of the gap (d) Stain the specimen
3. Which change makes the limit of resolution smaller? (a) Red light (b) Lower NA (c) Blue light (d) Stronger eyepiece
4. With light of 500 nm and an NA of 0.65, find the limit of resolution by Rayleigh's formula.

**Answers.** 1 (b), as sin 45° = 0.71; 2 (c); 3 (c); 4 0.61 × 500 ÷ 0.65 = 469 nm, or about 0.47 µm.

## References

- E. Hecht, *Optics*
- D. B. Murphy and M. W. Davidson, *Fundamentals of Light Microscopy and Electronic Imaging*
