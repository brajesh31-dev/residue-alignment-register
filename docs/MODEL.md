# Bounded residue alignment

State m,n integers2..9; a in0..m−1 and b in0..n−1. Invalid and null states return null. d=gcd(m,n) by repeated integer remainder; P=m*n/d. Generate A positions a+i*m below P and B positions b+j*n below P. Shared positions are intersection. In this bounded period there is exactly one shared position if d divides a−b and none otherwise. Zero is a real common position, not an absent result.

An independent model oracle searches positive integers for first common multiple, scans all positions by direct remainder equality, enumerates divisors for gcd and verifies equality of full arrays for each of (2+3+…+9)²=1936 states. Bounds permit period2..72. No application to practical systems.

SVG places each position at x=20+280x/(P−1) within 320×140. A circle y40, B square centered y90, common vertical line y25..105. The two plots normalize their own period, not shared absolute scale. Exact integer table provides every mark and count.

Applied and draft snapshots separate; invalid input clears draft marks and disables Apply; distinct valid Apply pushes prior state to history capped32; Undo restores and synchronizes inputs; Reset clears history. Modulus changes update HTML bounds without automatic remainder mutation.
