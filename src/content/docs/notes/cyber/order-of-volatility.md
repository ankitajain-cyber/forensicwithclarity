---
title: Order of volatility
description: Which digital evidence to collect first.
---

:::caution[Starter draft]
This note needs review by the site maintainer before you rely on it.
:::

Collect the evidence that disappears fastest first. This is called the **order of volatility**.

## Typical order

RFC 3227 gives this example:

1. CPU registers and cache
2. Routing table, ARP cache, process table, kernel statistics and memory
3. Temporary file systems
4. Disk
5. Remote logging and monitoring data relevant to the system
6. Physical configuration and network topology
7. Archival media

## Example

A computer is on, and malware is suspected. Switching it off would lose running processes, network connections and possibly encryption keys held in RAM. If policy and authorisation allow, memory is captured before the disk is imaged.

## The trade-off

Running a capture tool changes the live system slightly. Use a tested tool, record the time and commands, and explain why live collection was needed.

## Quick revision

- Most volatile first, least volatile last.
- Live collection always leaves some trace, so document it.

## Reference

[RFC 3227: Guidelines for Evidence Collection and Archiving](https://www.rfc-editor.org/rfc/rfc3227)
