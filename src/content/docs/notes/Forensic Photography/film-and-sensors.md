---
title: "Film and digital sensors"
description: "How silver halide film and electronic sensors record light, and what a pixel, a bit and a megapixel mean."
sidebar:
  order: 5
---

Film and sensor do the same work in different ways. Film records light as a **chemical change** in silver salts. A sensor records it as **electric charge**.

## The layers of black-and-white film

| Layer | Made of | Purpose |
|---|---|---|
| **Protective coating** | Hardened gelatin | Resists scratches |
| **Emulsion** | Silver halide crystals in gelatin | Sensitive to light |
| **Base** | Plastic; glass in early plates | Support |
| **Antihalation backing** | Dyed gelatin | Absorbs light that has passed through |

Without the last layer, bright light would reflect from the back of the base and expose the emulsion a second time. The result is a glow around bright objects, known as **halation**.

## From exposure to negative

1. **Exposure.** Light forms tiny specks of metallic silver on some crystals. This is the invisible **latent image**.
2. **Development.** The developer turns the exposed crystals into black silver.
3. **Stop bath.** A weak acid ends development.
4. **Fixing.** The fixer, usually sodium or ammonium thiosulphate, dissolves the silver halide that was not exposed.
5. **Washing and drying.**

The result is a **negative**: bright parts of the scene are dark. Printing through the negative reverses the tones again.

## CCD and CMOS

| | CCD | CMOS |
|---|---|---|
| **Full name** | Charge-coupled device | Complementary metal-oxide-semiconductor |
| **Origin** | Boyle and Smith, Bell Laboratories, 1969 | The active-pixel sensor for cameras was developed by Eric Fossum's team at NASA's Jet Propulsion Laboratory in the 1990s |
| **Reading out** | Charge is passed from pixel to pixel to a common amplifier | Each pixel has its own amplifier; rows are read in turn |
| **Speed and power** | Slower, higher consumption | Faster, lower consumption |
| **Present use** | Scientific and some older cameras | Almost all current cameras and phones |

Two special forms appear in scientific work. An **EMCCD** (electron-multiplying CCD) multiplies the signal before it is read and can record extremely faint light. A **back-illuminated CMOS** has its wiring behind the light-sensitive layer, so that less light is lost.

Because most CMOS sensors are read **row by row**, a fast-moving object may appear slanted. This is the rolling shutter effect.

## From photon to file

1. Photons strike the sensor.
2. They release electrons in the silicon. The proportion of photons that do so is the **quantum efficiency**.
3. The electrons collect in the **photosites** while the shutter is open.
4. The charge at each photosite is measured as a voltage.
5. An **analogue-to-digital converter** gives each voltage a number.
6. The processor builds the picture and writes the file.

A photosite does not see colour. A mosaic of red, green and blue filters, usually the **Bayer pattern**, lies over the sensor, and the missing colours are calculated from neighbouring photosites.

## Pixels, megapixels and bits

- A **pixel**, or picture element, is the smallest unit of a digital image.
- One **megapixel** is one million pixels. A picture of 6000 × 4000 pixels has 24 megapixels.
- **Bit depth** is the number of tones that each pixel can hold. Eight bits give 256 tones, and fourteen bits give 16,384.

For a fingerprint, resolution is judged on the object and not on the camera. The usual minimum is **1000 pixels per inch** at life size for latent prints and **500 pixels per inch** for ten-print records. More megapixels do not help if the print fills only a corner of the frame.

## File formats

| Format | Compression | Use |
|---|---|---|
| **Raw** | None, or lossless in most cameras | The original, holding all that the sensor recorded |
| **TIFF** | None or lossless | Working copies and enlargements |
| **JPEG** | **Lossy**: detail is discarded | General scene photographs, and copies for reports |

Evidence that will be **compared**, such as fingerprints and shoe prints, should not be recorded only as JPEG.

## ISO

ISO states the sensitivity of film, or the amplification used in a digital camera. A higher number permits a photograph in weaker light. The cost is **grain** in film and **noise** in a digital picture.

## References

- Edward M. Robinson, *Crime Scene Photography*
- Nobel Prize: [Physics 2009, the CCD sensor](https://www.nobelprize.org/prizes/physics/2009/summary/)
