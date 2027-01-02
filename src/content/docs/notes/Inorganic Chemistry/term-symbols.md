---
title: "L-S coupling and term symbols"
description: "Quantum numbers, how spins and orbital motions add, writing a term symbol step by step, and Hund's rules for the ground state."
sidebar:
  order: 8
---

An atom with several electrons can have the same configuration and still exist in different states of energy, since the electrons can arrange their spins and motions in several ways. A **term symbol** names each state. The lines of atomic spectra, and the colours of metal complexes, are described with them.

## The four quantum numbers

| Number | Symbol | Values | Describes |
| --- | --- | --- | --- |
| **Principal** | n | 1, 2, 3 … | Shell, size and energy |
| **Azimuthal** | l | 0 to n − 1 | Shape: s, p, d, f |
| **Magnetic** | m(l) | −l to +l | Direction in space |
| **Spin** | m(s) | +½ or −½ | Spin |

The number of orbitals in a subshell is **2l + 1**: one s, three p, five d, seven f.

## How the motions add

| Coupling | Method | Holds for |
| --- | --- | --- |
| **L-S**, or Russell-Saunders | All the l add to **L**, and all the s add to **S**. Then L and S add to **J** | **Light** atoms, up to about Z = 30 to 40 |
| **j-j** | In each electron l and s add to j first. Then the j values add | **Heavy** atoms |

The scheme was proposed by **Henry Norris Russell** and **Frederick Saunders** in **1925**. It works when the electrons act on each other more strongly than the spin of each acts on its own orbit.

## The symbol

> **²ˢ⁺¹L(J)**, with 2S + 1 at the upper left and J at the lower right

| Part | Meaning |
| --- | --- |
| **2S + 1** | **Multiplicity** |
| **L** | Written as a letter |
| **J** | From **L + S** down to **\|L − S\|** |

| L | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **Letter** | S | P | D | F | G | H |

| Unpaired electrons | S | 2S + 1 | Name |
| --- | --- | --- | --- |
| **0** | 0 | 1 | Singlet |
| **1** | ½ | 2 | Doublet |
| **2** | 1 | 3 | Triplet |
| **3** | 3/2 | 4 | Quartet |

Full shells give S = 0 and L = 0, so **only the partly filled subshell counts**.

## Finding the ground state

Draw the boxes of the subshell and mark them with m(l), from +l on the left to −l on the right. Put in the electrons by Hund's rule, singly and from the left.

1. **S** is half the number of unpaired electrons.
2. **L** is the sum of the m(l) values.
3. **J**: if the subshell is **less than half full**, J = \|L − S\|. If it is **more than half full**, J = L + S.

### Carbon, p²

| m(l) | +1 | 0 | −1 |
| --- | --- | --- | --- |
| **Electrons** | ↑ | ↑ | |

S = 1, so 2S + 1 = 3. L = 1 + 0 = 1, which is **P**. Less than half full: J = 1 − 1 = 0. The ground state is **³P₀**.

### Vanadium(III), d²

| m(l) | +2 | +1 | 0 | −1 | −2 |
| --- | --- | --- | --- | --- | --- |
| **Electrons** | ↑ | ↑ | | | |

S = 1. L = 2 + 1 = 3, which is **F**. J = 3 − 1 = 2. The ground state is **³F₂**.

### More examples

| Configuration | Ion or atom | Ground term |
| --- | --- | --- |
| **d¹** | Ti³⁺ | ²D₃/₂ |
| **d³** | Cr³⁺ | ⁴F₃/₂ |
| **d⁵** | Mn²⁺ | **⁶S₅/₂** |
| **d⁸** | Ni²⁺ | ³F₄ |
| **d⁹** | Cu²⁺ | ²D₅/₂ |
| **p³** | N | ⁴S₃/₂ |
| **p⁴** | O | ³P₂ |
| **s¹** | Na | ²S₁/₂ |

A subshell with n electrons and one with n **holes** have the same L and S. Thus d¹ and d⁹ are both ²D, and d² and d⁸ are both ³F. Only J differs.

## Hund's rules

For the **lowest** state:

1. The term with the **highest multiplicity** lies lowest.
2. Among these, the one with the **highest L** lies lowest.
3. J: the **lowest** J if the subshell is less than half full, and the **highest** J if it is more than half full.

### All the terms of d²

Two electrons in the d subshell can be arranged in **45** ways. They form five terms: **³F, ³P, ¹G, ¹D** and **¹S**.

Following Hund's rules strictly, the order is

> **³F < ³P < ¹G < ¹D < ¹S**

and this is the order expected in the examination. The rules are certain only for the **ground** state. Measured spectra of free d² ions place ¹D below ³P, in the order ³F < ¹D < ³P < ¹G < ¹S.

The number of arrangements is found from

> **N! ÷ (e! (N − e)!)**, where N is twice the number of orbitals and e the number of electrons

For p² it is 6! ÷ (2! × 4!) = **15**. The terms are ³P, ¹D and ¹S.

## Which changes give a line?

| Selection rule | |
| --- | --- |
| **ΔS = 0** | The multiplicity stays the same |
| **ΔL = 0, ±1** | |
| **ΔJ = 0, ±1** | But not from 0 to 0 |
| **Δl = ±1** for the electron that moves | s to p, p to d |

### The yellow lines of sodium

The outer electron falls from 3p to 3s. The upper state is split by J into two.

| Line | Change | Wavelength |
| --- | --- | --- |
| **D₁** | ²P₁/₂ → ²S₁/₂ | 589.6 nm |
| **D₂** | ²P₃/₂ → ²S₁/₂ | 589.0 nm |

This pair is the standard light of a refractometer and a polarimeter. See [emission spectroscopy](../../spectroscopy/emission-spectroscopy/).

The mercury line at **253.7 nm** is ³P₁ → ¹S₀. It breaks the rule ΔS = 0. In so heavy an atom L-S coupling no longer holds strictly, and the line is strong.

## Practice questions

1. The multiplicity of a state with two unpaired electrons is: (a) 1 (b) 2 (c) 3 (d) 4
2. The ground term of a d⁵ high-spin ion is: (a) ⁶S (b) ⁵D (c) ⁴F (d) ²D
3. L = 3 is written as: (a) P (b) D (c) F (d) G
4. Find the ground state of nitrogen, p³.

**Answers.** 1 (c); 2 (a); 3 (c); 4 three electrons stand singly in +1, 0 and −1. S = 3/2 and L = 0. The term is ⁴S, and J = 3/2, so the state is ⁴S₃/₂.

## References

- C. E. Housecroft and A. G. Sharpe, *Inorganic Chemistry*
- P. Atkins and J. de Paula, *Atkins' Physical Chemistry*
