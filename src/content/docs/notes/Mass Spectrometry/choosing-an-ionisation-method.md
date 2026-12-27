---
title: "Choosing an ionisation method"
description: "All the techniques side by side, with a simple order of decision."
sidebar:
  order: 9
---

No single source suits every sample. The choice depends on the **volatility**, **polarity**, **size** and **stability to heat** of the compound, and on the question being asked.

## Questions to ask

1. **Can the sample be vaporised without breaking down?** If so, a gas-phase technique can be used.
2. **Is structural information needed?** EI gives fragments and can be searched in a library.
3. **Is the molecular weight needed?** A soft technique keeps the molecule intact.
4. **Is the compound polar?** ESI suits polar compounds, APCI those of lower polarity, and APPI those that are non-polar.
5. **Is the molecule very large?** ESI and MALDI are the usual choices.
6. **Are salts present?** ESI is the most affected.

## Hard and soft techniques

| Feature | Hard ionisation | Soft ionisation |
|---|---|---|
| **Energy left in the ion** | High | Low |
| **Fragments** | Many | Few |
| **Molecular ion** | May be weak or absent | Usually strong, often as [M+H]⁺ |
| **Main information** | Structure | Molecular weight |
| **Examples** | EI | CI, FI, ESI, APCI, APPI, FAB, MALDI |

## All the techniques

| Technique | Agent | Main ion | Suitable for |
|---|---|---|---|
| **EI** | Electrons at 70 eV | M⁺• and fragments | Small, volatile, heat-stable |
| **CI** | Reagent gas ions | [M+H]⁺ | As for EI, when M⁺• is missing |
| **FI** | Electric field at a sharp anode | M⁺• | Volatile but easily broken |
| **ESI** | High voltage on a liquid | [M+H]⁺ or multiply charged | Polar, small to very large |
| **APCI** | Corona discharge | [M+H]⁺ | Low to medium polarity, heat-stable |
| **APPI** | Ultraviolet light | M⁺• or [M+H]⁺ | Non-polar |
| **Thermospray** | Heated capillary | [M+H]⁺ | Polar, mainly historical |
| **FAB** | Fast neutral atoms | [M+H]⁺ | Polar, non-volatile, unstable |
| **MALDI** | Laser and matrix | [M+H]⁺ | Proteins, peptides, polymers |

## Forms of the ion

| Ion | How it forms | Position in the spectrum |
|---|---|---|
| **M⁺•** | Loss of an electron | At M |
| **[M+H]⁺** | Gain of a proton | At M + 1 |
| **[M−H]⁻** | Loss of a proton, negative mode | At M − 1 |
| **[M+Na]⁺** | Gain of a sodium ion | At M + 23 |

## Worked examples

- **A white powder suspected to be cocaine.** It can be vaporised and a library match is wanted. Use **GC-MS with EI**.
- **A polar drug metabolite in urine.** It does not vaporise easily and the sample is a liquid. Use **LC-MS/MS with ESI**.
- **An intact protein.** It is far too large for the gas-phase techniques. Use **MALDI-TOF** or **ESI**.
- **A non-polar hydrocarbon with several rings.** It has no acidic or basic site. Use **APPI**, or GC-MS if it is volatile enough.

## Practice questions

1. Compare hard and soft ionisation.
2. Suggest an ionisation technique for a protein and give reasons.
3. A compound of mass 303 is examined by CI. At what m/z is the main peak expected? (Answer: 304)

## References

- E. de Hoffmann and V. Stroobant, *Mass Spectrometry: Principles and Applications*
- J. H. Gross, *Mass Spectrometry: A Textbook*
- D. A. Skoog, F. J. Holler and S. R. Crouch, *Principles of Instrumental Analysis*
