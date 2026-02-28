---
title: "Comparison of Serial and OpenMP Parallel Performance in Vector Matrix Multiplication"
description: "Benchmarking basic, vectorized, OpenMP-parallel, and CBLAS vector matrix multiplication on Perlmutter, finding compiler vectorization delivers a 4-5x speedup and 4 threads is the optimal OpenMP thread count."
date: 2025-11-15
---

Compares four implementations of vector matrix multiplication (y := Ax + y) on Perlmutter CPU nodes across problem sizes from N=1024 to N=16384. Compiler vectorization flags alone (AVX2) deliver a 4–5x speedup over basic serial code. OpenMP parallelism incurs overhead at small problem sizes but outperforms CBLAS at large sizes, with 4 threads consistently offering the best balance of parallelism and thread-management cost.

<embed src="/papers/openmp.pdf" type="application/pdf" width="100%" height="800px" />
