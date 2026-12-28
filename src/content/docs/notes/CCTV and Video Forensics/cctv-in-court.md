---
title: "CCTV evidence in court"
description: "The admissibility of CCTV footage in India under the Bharatiya Sakshya Adhiniyam, 2023."
sidebar:
  order: 17
---

CCTV recordings are **electronic records**. Whether a court admits them, and the weight it gives them, depends on the law, the manner in which they are produced and the facts of the case.

## Statutory framework

The Bharatiya Sakshya Adhiniyam (BSA), 2023 came into force on **1 July 2024**, subject to transitional provisions.

| Section | Subject |
|---|---|
| **61** | Legal recognition of electronic and digital records |
| **62** | Contents of electronic records are to be proved in accordance with Section 63 |
| **63** | Conditions for the admission of electronic records, including the certificate |

Section 63 corresponds to **Section 65B of the Indian Evidence Act, 1872**, which the BSA replaced. Older judgments speak of a "65B certificate". The definition of "document" in **Section 2(1)(d)** includes electronic and digital records, and the explanations to **Section 57** describe when such records are treated as primary evidence.

Two provisions of the Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 also bear on CCTV. **Section 105** requires search and seizure to be recorded by audio-video means. **Section 176(3)** provides for a forensic expert to visit the scene where an offence is punishable with imprisonment of seven years or more.

## Conditions for a copy

Under Section 63, a printed, stored or copied output may be treated as a document without production of the original device, if the conditions are met. In outline:

1. the device was used regularly to create, store or process information in the period concerned
2. information of that kind was regularly fed into it in the ordinary course of the activity
3. the device was operating properly, or any fault did not affect the record or its accuracy
4. the output reproduces, or is derived from, that information

## The Section 63 certificate

Under **Section 63(4)**, a certificate must accompany the electronic record **each time** it is submitted as evidence. The form is set out in the Schedule to the Act and is in two parts.

| Part | Completed by |
|---|---|
| **A** | The party, meaning the person in charge of the device or of the management of the activity for which it was used |
| **B** | An expert |

The certificate identifies the electronic record and the manner in which it was produced. It gives particulars of the device, such as its make, model and serial number. It also states the **hash value** and the algorithm used, with a hash report enclosed. The form names SHA1, SHA256 and MD5, and allows other legally accepted standards.

In *Pune Bar Association v. Union of India* (2026), the Supreme Court upheld Section 63(4), including the requirements that the hash value be stated and that an expert certify.

For an actual case, the current text of the Act and its Schedule must be used.

## Admissibility and weight

These are separate questions.

| | Admissibility | Weight |
|---|---|---|
| **Question** | May the court receive the footage? | How far should the court rely on it? |
| **Depends on** | Relevance, and compliance with the statutory conditions | Quality, continuity, timing, handling and explanation |

Footage may be properly certified and yet prove little, because the picture is dark or the custody is doubtful.

## Leading judgments

The first four were decided under the earlier Act and are read with the BSA in mind.

| Case | Principle |
|---|---|
| *Anvar P.V. v. P.K. Basheer* (2014) | Secondary electronic evidence requires the certificate |
| *Tomaso Bruno v. State of U.P.* (2015) | Failure to produce the best available CCTV evidence may lead to an adverse inference |
| *Shafhi Mohammad v. State of H.P.* (2018) | Relaxed the requirement where the party did not possess the device. **Overruled in 2020** |
| *Arjun Panditrao Khotkar v. Kailash Kushanrao Gorantyal* (2020) | The certificate is a condition of admissibility. It is not needed where the original itself is produced |
| *Paramvir Singh Saini v. Baljit Singh* (2020) | Directed the installation of CCTV in police stations |

Two of these are examined in the note on [case studies](../cctv-cases/).

## Matters the court considers

| Matter | Explanation |
|---|---|
| **Relevance** | The footage must relate to an issue in the case, such as presence, movement or the order of events |
| **Authenticity and integrity** | The source is established through hashes, system records and metadata |
| **Chain of custody** | Collection, transfer, storage and examination are documented |
| **Original or derivative** | Recorder data, a native export, a converted clip and an enhanced clip are distinct things |
| **Expert evidence** | An examiner may explain the acquisition, technical properties, clock differences and processing |
| **Limitations** | Poor quality, blind spots, incorrect timestamps and gaps may reduce reliability |

## The work of the expert

1. Collect the footage correctly, or establish how it was collected.
2. Verify the hash and the chain of custody.
3. Complete Part B of the certificate accurately.
4. Examine authenticity, where it is in question.
5. Enhance and extract frames in a repeatable way.
6. Describe what the footage shows without claiming identity or intent beyond it.
7. Separate observation from opinion in the report.
8. Explain the limitations in court without waiting to be asked.

## Illustrative case: theft at a shop

*Hypothetical.* The stages by which footage of a shop theft would be brought to court are as follows.

1. Acquire the footage through an authorised procedure.
2. Identify the camera, the recorder and the period.
3. Record the clock settings.
4. Preserve the native export and its player.
5. Calculate and verify the hash.
6. Maintain the chain of custody.
7. Extract the frames required, and enhance only a working copy.
8. Report the methods, findings and limitations.
9. Complete both parts of the Section 63 certificate.

No identification should be claimed that the quality of the image cannot support.

## References checked

- Supreme Court of India: [Arjun Panditrao Khotkar v. Kailash Kushanrao Gorantyal, judgment of 14 July 2020](https://api.sci.gov.in/supremecourt/2017/39058/39058_2017_34_1501_22897_Judgement_14-Jul-2020.pdf)
- Law Web: [Tomaso Bruno, omission to produce CCTV footage](https://www.lawweb.in/2015/01/whether-omission-to-produce-cctv.html)
- Taxmann: [Bharatiya Sakshya Adhiniyam 2023, key changes](https://www.taxmann.com/post/blog/bharatiya-sakshya-adhiniyam-2023), on the date of commencement and Section 61
- Taxmann: [Section 63 BSA certificate](https://www.taxmann.com/post/blog/section-63-bsa-certificate)
- LiveLaw: [Supreme Court rejects challenge to Section 63(4) BSA](https://www.livelaw.in/top-stories/supreme-court-rejects-challenge-to-s634-bsa-mandating-hash-value-disclosure-for-electronic-evidence-535950)
