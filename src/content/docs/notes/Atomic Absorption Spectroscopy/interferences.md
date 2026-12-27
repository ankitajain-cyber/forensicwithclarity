---
title: "Interferences"
description: "What can falsify a reading, and how each fault is corrected."
sidebar:
  order: 10
---

An interference is any effect that makes the signal **higher or lower** than the true value.

## Summary

| Type | Cause | Usual effect | Correction |
|---|---|---|---|
| **Chemical** | A stable compound forms in the flame | Low | Hotter flame, releasing agent, protective agent |
| **Ionisation** | Atoms lose an electron | Low | Ionisation suppressant, cooler flame |
| **Physical (matrix)** | Viscosity or surface tension differs from the standards | Usually low | Matrix matching, dilution, standard addition |
| **Spectral** | Another line overlaps | High | Another wavelength, narrower slit |
| **Background** | Smoke, salt particles or molecules block the light | High | Background correction |

## Chemical interference

This is the most common type in flame work. The analyte combines with an **anion** or with oxygen and is not released as atoms.

**Example.** **Phosphate** lowers the signal of **calcium**, because it forms a calcium compound that the flame does not easily break.

### Corrections

- **Releasing agent.** **Lanthanum** or **strontium** is added in excess. It binds the phosphate and leaves the calcium free.
- **Protective agent.** **EDTA** binds the metal in a form that breaks down easily in the flame.
- **Hotter flame.** Nitrous oxide and acetylene break the stable compound.

The elements **Al, Ti and W** form stable **oxides**, and need the hotter, fuel-rich flame for the same reason.

## Ionisation interference

In a hot flame, metals with a low ionisation energy, such as **sodium, potassium, calcium and barium**, are partly ionised.

> M ⇌ M⁺ + e⁻

An **ionisation suppressant**, such as an excess of **caesium or potassium**, is added. It ionises easily and fills the flame with electrons, which push the balance back towards neutral atoms.

## Physical interference

The rate at which liquid is drawn up depends on its **viscosity**, **surface tension** and content of dissolved solids. Thick samples such as blood give fewer and larger droplets than watery standards. The sample is digested or diluted, and standards are prepared in a similar matrix.

## Spectral interference

Absorption lines are very narrow, so true overlap of two elements is **rare**. When it occurs, another line of the analyte is chosen.

## Background absorption

Smoke, undissolved salts and molecules can **scatter or absorb** light over a wide band. The instrument would report this as metal. It is most serious in the **graphite furnace** and at **short wavelengths**.

| Method | How it works |
|---|---|
| **Deuterium lamp** | A lamp with a broad spectrum measures the background, which is subtracted from the total |
| **Zeeman effect** | A magnetic field splits the atomic line, so background and atoms are measured separately at the same wavelength |
| **Smith-Hieftje** | The hollow cathode lamp is pulsed at high current, which broadens its line and allows the background to be measured |

## Finding an interference

1. Add a known amount of the metal to the sample.
2. Measure how much is **recovered**.
3. A recovery well away from 100% shows that something in the sample is altering the signal.

**Example.** The sample reads 2.0 ppm. After 1.0 ppm is added it reads 2.6 ppm. Recovery is 0.6 ÷ 1.0 = **60%**, so the signal is being suppressed.

## Practice questions

1. Explain the effect of phosphate on calcium and how it is overcome.
2. What is an ionisation suppressant?
3. Why is background correction important in furnace work?
4. A sample of 4.0 ppm reads 4.9 ppm after 1.0 ppm is added. Find the recovery. (Answer: 90%)

## References

- [Atomic absorption spectroscopy: interference](https://app.jove.com/v/14819), JoVE
- D. A. Skoog, F. J. Holler and S. R. Crouch, *Principles of Instrumental Analysis*
- B. Welz and M. Sperling, *Atomic Absorption Spectrometry*
