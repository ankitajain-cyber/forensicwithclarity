---
title: "Hyphenated techniques"
description: "Joining a separation to an identification: GC-MS, LC-MS and their relatives, the interface between them, and proof of identity."
sidebar:
  order: 8
---

Chromatography separates but does not identify with certainty. Spectroscopy identifies but is confused by mixtures. A **hyphenated technique** joins the two, and each makes good the weakness of the other. The term was introduced by **Tomas Hirschfeld** in **1980**.

## The family

| Technique | Joins | Typical use |
| --- | --- | --- |
| **GC-MS** | Gas chromatograph and mass spectrometer | Drugs, fire debris, pesticides |
| **LC-MS** | Liquid chromatograph and mass spectrometer | Drugs in blood, peptides, toxins |
| **LC-MS/MS** | The same with **two** stages of mass analysis | Traces in urine, hair and blood |
| **GC-FTIR** | Gas chromatograph and infrared | Isomers with similar mass spectra |
| **Py-GC-MS** | Pyrolysis, GC and MS | Paint, rubber, fibre, adhesive |
| **CE-MS** | Capillary electrophoresis and MS | Charged drugs, proteins |
| **ICP-MS** | Plasma and MS | Traces of metals, glass |

## GC-MS

The gas chromatograph works near ordinary pressure and the mass spectrometer in a **vacuum**. With a capillary column the flow is so small, about 1 mL a minute, that the end of the column can enter the ion source directly. Older packed columns needed a **jet separator** to remove the helium.

The molecules are ionised by [electron ionisation](../../mass-spectrometry/electron-ionisation/) at **70 eV**. The spectrum is the same in every laboratory, so it can be searched in a **library** of several hundred thousand compounds.

GC-MS was long called the "gold standard" for drugs. It needs substances that are volatile and stable, or that can be made so.

## LC-MS

Here the difficulty is greater, because the instrument must remove a **liquid**. The interface is also the ion source.

| Interface | Suits |
| --- | --- |
| [**Electrospray, ESI**](../../mass-spectrometry/electrospray-ionisation/) | Polar and large molecules |
| [**APCI**](../../mass-spectrometry/apci-appi-and-thermospray/) | Smaller molecules of medium polarity |

Salts that do not evaporate, such as phosphate, block the source. **Formic acid** or **ammonium acetate** is used in the solvent instead.

These are soft methods and give mainly the ion of the whole molecule, **[M+H]⁺**. To obtain fragments, the ion is broken by collision with a gas in a second stage. This is **tandem mass spectrometry**.

In blood or urine, other substances may **reduce** the signal. This is the **matrix effect**. A standard labelled with **deuterium** is added to correct for it.

## Two ways of working

| Mode | What is recorded | Used for |
| --- | --- | --- |
| **Full scan** | All masses in a range | Finding an **unknown** |
| **Selected ion monitoring, SIM** | A few chosen ions | Measuring a **known** substance at low level |
| **Multiple reaction monitoring, MRM** | Chosen parent ion **and** its fragment, in LC-MS/MS | The most selective |

The sum of all ions against time is the **total ion chromatogram**.

## When may identity be reported?

A positive report needs agreement in more than one independent feature.

1. The **retention time** agrees with that of a standard run under the same conditions.
2. The **mass spectrum** agrees, or the chosen ions are present in the right **ratio**.
3. The **blank** that was run just before shows nothing.

A high score from the library is a suggestion and not a proof. The examiner compares the spectra and runs a **reference standard**.

Isomers need care. Some have nearly the same mass spectrum and must be separated by retention time. This is explained in [mass spectrometry in forensic science](../../mass-spectrometry/mass-spectrometry-in-forensic-science/).

## GC-MS or LC-MS?

| Question | GC-MS | LC-MS |
| --- | --- | --- |
| Is the substance volatile? | Needed | Not needed |
| Is derivatisation needed? | Often | Seldom |
| Is there a general library? | **Yes** | Limited, since spectra vary with the instrument |
| Large molecules | No | **Yes** |
| Matrix effect | Small | May be serious |

## Sensitivity compared

A thin-layer plate shows micrograms. HPLC with a refractive index detector is less sensitive than HPLC with a diode array. GC with an **electron capture** detector finds picograms of a chlorinated pesticide. An instrument that ends in a **high-resolution mass spectrometer**, such as GC-QTOF, is at the top, and it also shows what the substance is.

## Practice questions

1. In GC-MS the mass spectrometer works: (a) At high pressure (b) In a vacuum (c) In water (d) In air
2. The interface commonly used in LC-MS for polar drugs is: (a) Jet separator (b) Electrospray (c) Hollow cathode (d) Deuterium lamp
3. SIM is chosen in order to: (a) Identify any unknown (b) Measure a known substance at low level (c) Remove water (d) Heat the column
4. Why is a library match alone not enough to report a drug?

**Answers.** 1 (b); 2 (b); 3 (b); 4 isomers and related substances can give nearly the same spectrum, so the retention time and a reference standard must also agree.

## References

- J. Throck Watson and O. David Sparkman, *Introduction to Mass Spectrometry*
- T. Hirschfeld, "The Hy-phen-ated Methods", *Analytical Chemistry*, 1980
