---
title: "Summation Method Performance Analysis"
description: "A performance study comparing direct, vector, and indirect summation on the Perlmutter supercomputer, showing serial array access is roughly 100x faster than random access."
date: 2025-10-15
---

A performance comparison of three summation methods — direct (register-only), vector (sequential array), and indirect (random array traversal) — run on CPU nodes at the Perlmutter supercomputer at NERSC. Direct and vector summation achieved ~1100–1200 MFLOP/s, while indirect summation reached only ~11–12 MFLOP/s, confirming that random memory access is roughly two orders of magnitude slower than serial access due to cache miss overhead.

<embed src="/papers/summation.pdf" type="application/pdf" width="100%" height="800px" />
