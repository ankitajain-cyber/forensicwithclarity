---
title: "Hashing and authentication of CCTV footage"
description: "What a hash value establishes, what it cannot, and how the authenticity of footage is examined."
sidebar:
  order: 14
---

Two questions must be kept apart. **Integrity** asks whether a file has changed, and hashing answers it. **Authenticity** asks whether a recording is what it is claimed to be, and hashing alone cannot answer it.

## Hash functions

A hash function converts digital data into an output of fixed length, called a hash value, digest or "digital fingerprint". If the data change, a secure hash function will almost certainly return a different digest. The length of the digest does not depend on the size of the file: a small image and a long video both yield a 256-bit SHA-256 digest.

| Property | Meaning |
|---|---|
| **Deterministic** | The same input always gives the same digest |
| **Fixed length** | The digest has the same size for any input |
| **One-way** | The input cannot feasibly be recovered from the digest |
| **Collision resistant** | It is not feasible to find two inputs with the same digest |
| **Avalanche effect** | A change of a single bit gives an entirely different digest |

| Algorithm | Output | Status |
|---|---|---|
| **MD5** | 128 bits (32 hex characters) | Older, with known collision weaknesses. Should not be relied on alone |
| **SHA-1** | 160 bits (40 hex characters) | Older, with known collision weaknesses |
| **SHA-256** | 256 bits (64 hex characters) | Widely used today for verifying integrity |
| **SHA-512** | 512 bits (128 hex characters) | The same SHA-2 family, with a longer digest |

A **collision** occurs when two different inputs produce the same hash. A practical collision for SHA-1 was demonstrated in 2017. MD5 is still met in older reports and is sometimes recorded together with SHA-256.

### Hashing and encryption

| | Hashing | Encryption |
|---|---|---|
| **Purpose** | To show that data are unchanged | To keep data secret |
| **Direction** | One-way | Reversible with the key |
| **Key** | None | Required |
| **Output** | Fixed length | Varies with the input |
| **Example** | SHA-256 | AES |

## Procedure

![Hash the acquired file, record the digest, hash the copy and compare the two](./hash-check.svg)

1. Identify the evidence and preserve the acquired file.
2. Select an algorithm, such as SHA-256, and calculate the first hash.
3. Record the algorithm, digest, tool and version, date and time.
4. Hash the copy with the **same algorithm**.
5. Compare the two digests.
6. Repeat the check at each transfer and before the evidence is produced in court.

On Windows, the digest of a file can be calculated with:

```
certutil -hashfile video.dav SHA256
```

On Linux:

```
sha256sum video.dav
```

Suppose that an examiner exports a recording of a burglary from an NVR and calculates its SHA-256 hash. The copy on the evidence drive is then hashed as well. If the digests match, this supports the conclusion that the two files have identical contents.

## Limits of hashing

A match does not prove who made the video, where it originated or that the clock was correct. It cannot reveal editing carried out **before** the first hash was calculated. Nor does hashing one exported file verify the recorder as a whole, its logs or its settings.

Exporting the same footage twice may give two different digests, because the recorder may write a new date or header into each file. A converted copy will always have its own digest, so its connection with the original has to be shown by documentation.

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

### Examining the file

- **Structure.** The internal arrangement of the file is compared with recordings made by the same model of recorder. Editing software commonly leaves a different arrangement.
- **Metadata.** The encoder name, dates and device details may show that the file passed through other software.
- **Compression.** Irregular groups of frames, or traces of double compression, indicate re-encoding.
- **Format.** A file said to come directly from a DVR but supplied as an ordinary MP4 is probably a conversion.

### Examining the picture

- **Continuity.** The displayed clock and the frame count should advance together.
- **Consistency.** Light, shadow, reflection and noise should agree across the scene.
- **Edges.** Compression around an object may differ if it was inserted.
- **Faces.** Synthetic faces may show blurred boundaries or inconsistent light, though good examples may not.

### Possible signs of alteration and other explanations

| Observation | Possible alteration | Innocent explanation to exclude |
|---|---|---|
| Jump in the clock | Frames removed | Motion recording, correction of the clock, loss of network |
| Repeated frames | Activity concealed by a loop | Fault of the recorder or network |
| Sudden change of light or noise | Two clips joined | Change to night mode, a lamp switched on |
| Name of an editor in the metadata | Edited | Trimmed or converted for convenience |
| Double compression | Edited and saved again | Export that re-encodes |

The finding is tested against the known behaviour of the same model of recorder. **An anomaly is a question and not yet a conclusion.**

**No single test proves authenticity.** An unusual feature may have an innocent cause, so the evidence must be weighed as a whole.

## References checked

- NIST: [Hash Functions](https://csrc.nist.gov/projects/hash-functions) and [NIST Retires SHA-1](https://www.nist.gov/news-events/news/2022/12/nist-retires-sha-1-cryptographic-algorithm)
