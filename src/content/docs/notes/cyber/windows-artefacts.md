---
title: Windows artefacts
description: Common Windows evidence sources and the questions they help answer.
---

:::caution[Starter draft]
This note needs review by the site maintainer before you rely on it.
:::

An artefact is a trace left by the system or a user. Windows versions and settings affect what is recorded.

| Artefact | Where | Helps answer |
|---|---|---|
| Event logs | `C:\Windows\System32\winevt\Logs` | Who logged on? What services were installed? |
| Prefetch | `C:\Windows\Prefetch` | Was a program run, and when? |
| User registry hive | `NTUSER.DAT` in the user's profile | What did this user open or configure? |
| Master File Table | `$MFT` on an NTFS volume | What files existed, and with what timestamps? |
| Recycle Bin | `$Recycle.Bin` on each volume | What was deleted, and from where? |

## Useful event IDs

| ID | Log | Meaning |
|---|---|---|
| 4624 | Security | Successful logon |
| 4625 | Security | Failed logon |
| 4672 | Security | Special privileges assigned to a new logon |
| 4688 | Security | New process created, if auditing is on |
| 4720 | Security | User account created |
| 1102 | Security | Security log cleared |
| 7045 | System | New service installed |

## Avoid weak conclusions

One artefact rarely proves what a person did. A logon shows that an account was used, not who was at the keyboard. Support each finding with a second source and check the time zone.
