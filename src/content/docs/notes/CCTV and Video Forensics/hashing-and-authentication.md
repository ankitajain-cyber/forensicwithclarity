---
title: "Hashing and authentication of CCTV footage"
description: "What a hash value establishes, what it cannot, and how the authenticity of footage is examined."
sidebar:
  order: 7
---

Two questions must be kept apart. **Integrity** asks whether a file has changed, and hashing answers it. **Authenticity** asks whether a recording is what it is claimed to be, and hashing alone cannot answer it.

## Hash functions

A hash function converts digital data into an output of fixed length, called a hash value, digest or "digital fingerprint". If the data change, a secure hash function will almost certainly return a different digest. The length of the digest does not depend on the size of the file: a small image and a long video both yield a 256-bit SHA-256 digest.

| Algorithm | Output | Status |
|---|---|---|
| **MD5** | 128 bits (32 hex characters) | Older, with known collision weaknesses. Should not be relied on alone |
| **SHA-1** | 160 bits (40 hex characters) | Older, with known collision weaknesses |
| **SHA-256** | 256 bits (64 hex characters) | Widely used today for verifying integrity |
| **SHA-512** | 512 bits (128 hex characters) | The same SHA-2 family, with a longer digest |

A **collision** occurs when two different inputs produce the same hash.

## Procedure

![Hash the acquired file, record the digest, hash the copy and compare the two](./hash-check.svg)

1. Identify the evidence and preserve the acquired file.
2. Select an algorithm, such as SHA-256, and calculate the first hash.
3. Record the algorithm, digest, tool and version, date and time.
4. Hash the copy with the **same algorithm**.
5. Compare the two digests.

Suppose that an examiner exports a recording of a burglary from an NVR and calculates its SHA-256 hash. The copy on the evidence drive is then hashed as well. If the digests match, this supports the conclusion that the two files have identical contents.

## Limits of hashing

A match does not prove who made the video, where it originated or that the clock was correct. It cannot reveal editing carried out **before** the first hash was calculated. Nor does hashing one exported file verify the recorder as a whole, its logs or its settings.

A mismatch calls for investigation. Tampering is one explanation, but corruption, an incomplete copy or a format conversion will also produce it.

## Authentication

Authentication establishes that a recording is what it is claimed to be, for example that it was in fact exported from a particular recorder. It draws on several lines of evidence.

| Line of evidence | What is examined |
|---|---|
| **Hash verification** | Whether the files compared are identical |
| **Metadata** | Timestamps, resolution, frame rate, codec and camera identifiers, any of which may be missing or altered |
| **Frame sequence** | Gaps, repeated frames or discontinuities in time |
| **System logs** | Agreement of the video with recorder logs, camera records and VMS audit trails |
| **Audio and video** | Whether sound and picture remain synchronised, where audio exists |
| **Encoding** | Changes in compression. An ordinary export can also re-encode video |
| **Other evidence** | Other cameras, access logs, independent timestamps and witness accounts |
| **Acquisition history** | Who obtained the recording, how it was transferred and what processing was recorded |

**No single test proves authenticity.** An unusual feature may have an innocent cause, so the evidence must be weighed as a whole.

## References checked

- NIST: [Hash Functions](https://csrc.nist.gov/projects/hash-functions) and [NIST Retires SHA-1](https://www.nist.gov/news-events/news/2022/12/nist-retires-sha-1-cryptographic-algorithm)
