---
title: "Quantum yield and energy transfer"
description: "Counting molecules against photons, high and low yields, photosensitised reactions with mercury, and FRET."
sidebar:
  order: 3
---

The law of Stark and Einstein says that one photon activates one molecule. It does not say how many molecules will have reacted in the end. This is measured by the **quantum yield**.

## Definition

> **Quantum yield, Φ = number of molecules that react ÷ number of photons absorbed**

Moles may be used in place of numbers:

> **Φ = moles that react ÷ einsteins absorbed**

For fluorescence, the same idea is written as photons given out ÷ photons absorbed. This value cannot be greater than 1 in the ordinary case. For fluorescein in alkali it is about 0.9.

### An example

A solution absorbs 2.0 × 10¹⁸ photons, and 5.0 × 10¹⁷ molecules change.

Φ = 5.0 × 10¹⁷ ÷ 2.0 × 10¹⁸ = **0.25**

One photon in four has been useful.

## Low, normal and high yields

| Quantum yield | Example | Reason |
| --- | --- | --- |
| **Less than 1** | Breakdown of **ammonia** gas, about 0.2 | The excited molecule loses energy first, or the parts join again |
| **1** | Many simple dissociations | Each photon is used once |
| **2** | **Hydrogen iodide** gas: 2 HI → H₂ + I₂ | The H atom from one molecule attacks a second |
| **Very high**, 10⁴ to 10⁶ | **Hydrogen with chlorine** | A **chain reaction** |

Hydrogen and **bromine** have a very low yield, about 0.01, at room temperature, although the equation looks the same. The step Br• + H₂ → HBr + H• takes in much energy, so it is slow and the chain does not run.

**A quantum yield above 1 does not break the second law.** One photon still activates one molecule. The others react in secondary steps. An assertion on this point, with the chain as the reason, has been set in the examination.

### Reasons for a low yield

1. The excited molecule returns to the ground state by light, heat or collision.
2. The two parts are held together by the solvent and **recombine**. This is the **cage effect**.
3. The energy of the photon is too small to break the bond.
4. The product absorbs light and changes back.

## Measuring it

Two quantities are needed.

- **Molecules changed**, by titration, gas volume or spectroscopy.
- **Photons absorbed**, by an **actinometer**. This is a reaction with a known quantum yield, which is placed in the same beam.

| Actinometer | Reaction |
| --- | --- |
| **Uranyl oxalate** | Light breaks down oxalic acid |
| **Potassium ferrioxalate** | Iron(III) is reduced to iron(II), which gives a red colour with phenanthroline |

## Photosensitised reactions

Sometimes the molecule that should react cannot absorb the light. A second substance, the **sensitiser**, absorbs it and hands over the energy. It is not used up.

### Mercury vapour

Mercury atoms absorb at **253.7 nm**. The excited atom carries 471 kJ per mole. When it meets a hydrogen molecule, whose bond needs 436 kJ, the bond breaks:

| Step | |
| --- | --- |
| Hg + light → Hg* | The sensitiser absorbs |
| Hg* + H₂ → Hg + 2 H• | The energy is passed on |

Hydrogen alone does not absorb at 253.7 nm. **Ethylene** mixed with mercury vapour reacts in the same way at this wavelength, and this example has appeared in the examination under the name **photosensitised reaction**.

### Other examples

- **Chlorophyll** in photosynthesis. Carbon dioxide and water do not absorb visible light.
- **Oxygen with a dye.** Dyes such as eosin pass energy from the triplet state to oxygen and make **singlet oxygen**, which is very reactive. It bleaches dyes and harms cells.
- **Photodynamic therapy** uses the same effect against tumours.

### Conditions for a good sensitiser

1. It absorbs strongly at the wavelength of the lamp.
2. Its excited state has **more** energy than that of the acceptor.
3. Its excited state lives long enough to meet the acceptor. For this reason triplets serve best.
4. It is not changed in the reaction.

**Benzophenone** is the usual sensitiser in organic work, because nearly every excited molecule crosses to the triplet state.

## Ways in which energy passes

| Way | Meaning | Distance |
| --- | --- | --- |
| **Radiative**, or trivial | One molecule gives out light and the other absorbs it | Any |
| **Förster**, or FRET | The two act on each other like a pair of aerials, without light | 1 to 10 nm |
| **Dexter** | Electrons are exchanged when the two touch | Below 1 nm |

In **FRET** the emission of the donor must overlap the absorption of the acceptor. The effect falls with the **sixth power** of the distance, so it acts as a ruler for molecules.

### FRET in DNA work

A **TaqMan** probe in real-time PCR carries a fluorescent **reporter** and a **quencher**. While the probe is whole, the energy passes to the quencher and no light is seen. The enzyme cuts the probe as it copies the DNA, the two separate, and the reporter shines. The light grows with the amount of DNA. See [extraction and quantification](../../dna-profiling/extraction-and-quantification/). The dyes of many STR kits use energy transfer as well.

## Quenching of the triplet

Phosphorescence is quenched when a molecule in the triplet state meets another, M:

> T₁ + M → S₀ + M, with heat

**Oxygen** is the strongest quencher of triplets, because its own ground state is a **triplet**. Samples for phosphorescence are therefore freed of air.

## Practice questions

1. Hydrogen and chlorine have a very high quantum yield because: (a) The bond is weak (b) A chain reaction follows (c) The gas is heavy (d) Each molecule absorbs many photons
2. Ethylene reacts with mercury vapour at 253.7 nm. This is: (a) Bioluminescence (b) A photosensitised reaction (c) Internal conversion (d) Chemiluminescence
3. 6 × 10¹⁸ molecules react when 3 × 10¹⁸ photons are absorbed. The quantum yield is: (a) 0.5 (b) 1 (c) 2 (d) 18
4. Why is no light seen from a whole TaqMan probe?

**Answers.** 1 (b); 2 (b); 3 (c); 4 the reporter and the quencher are close together, so the energy passes to the quencher by FRET.

## References

- K. K. Rohatgi-Mukherjee, *Fundamentals of Photochemistry*
- B. R. Puri, L. R. Sharma and M. S. Pathania, *Principles of Physical Chemistry*
