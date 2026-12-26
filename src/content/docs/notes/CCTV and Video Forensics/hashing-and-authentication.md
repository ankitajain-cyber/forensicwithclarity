---
title: "Hashing and authentication of CCTV footage"
description: "What a hash value can and cannot show, and how footage is checked for tampering."
sidebar:
  order: 7
---

- **Integrity:** has the file changed? Hashing answers this.
- **Authenticity:** is the recording what it is claimed to be? Hashing alone cannot answer this.

## Hashing

A hash function turns digital data into an output of fixed length, called a hash value, digest or "digital fingerprint". If the data changes, a secure hash function will almost certainly give a different digest.

The length does not depend on file size. A small image and a long video both give a 256-bit SHA-256 digest.

| Algorithm | Output | Use |
|---|---|---|
| **MD5** | 128 bits (32 hex characters) | Older. Known collision weaknesses, so do not rely on it alone |
| **SHA-1** | 160 bits (40 hex characters) | Older. Known collision weaknesses |
| **SHA-256** | 256 bits (64 hex characters) | Widely used today for checking integrity |
| **SHA-512** | 512 bits (128 hex characters) | Same SHA-2 family, with a longer digest |

A **collision** is when two different inputs give the same hash.

### Steps

![Hash the acquired file, record the digest, hash the copy and compare the two](./hash-check.svg)

1. Identify the evidence and preserve the acquired file.
2. Choose an algorithm, such as SHA-256, and calculate the first hash.
3. Record the algorithm, digest, tool and version, date and time.
4. Hash the copy with the **same algorithm**.
5. Compare the two.

**Example:** an examiner exports a burglary recording from an NVR and calculates its SHA-256 hash. The copy on the evidence drive is hashed too. If the digests match, this supports that the two files have identical contents.

### Limits

- A match does not prove who made the video, where it came from, or that the clock was right.
- It cannot reveal editing done **before** the first hash.
- Hashing one exported file does not verify the whole recorder, its logs or its settings.
- A mismatch means "investigate". The cause may be corruption, an incomplete copy or a conversion, and not only tampering.

## Authentication

Authentication establishes that a recording is what it is claimed to be, for example that it really was exported from a particular recorder.

| Method | What is checked |
|---|---|
| **Hash verification** | Whether compared files are identical |
| **Metadata** | Timestamps, resolution, frame rate, codec, camera identifiers. These can be missing or changed |
| **Frame sequence** | Gaps, repeated frames or jumps in time |
| **System logs** | Whether the video agrees with recorder logs, camera records and VMS audit trails |
| **Audio and video** | Whether sound and picture stay in step, where audio exists |
| **Encoding** | Changes in compression. An ordinary export can also re-encode video |
| **Other evidence** | Other cameras, access logs, independent timestamps, witness accounts |
| **Acquisition history** | Who obtained it, how it was transferred, and what processing was recorded |

**No single test proves authenticity.** An unusual feature may have an innocent cause, so weigh all the evidence together.

## Points checked against

- NIST: [Hash Functions](https://csrc.nist.gov/projects/hash-functions) and [NIST Retires SHA-1](https://www.nist.gov/news-events/news/2022/12/nist-retires-sha-1-cryptographic-algorithm)
