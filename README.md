# Residue Alignment Register

An independent symbolic arithmetic workbench for two small integer congruence conditions. Declare each modulus and remainder, observe the actual integer marks in one shared repetition period, and discover whether their two tracks align. This is classroom number theory only: no practical systems, authentication, encryption, security analysis or data.

![Original paired-track illustration](site/art/register.svg)

[Open the register](https://brajesh31-dev.github.io/residue-alignment-register/) · [Model](docs/MODEL.md) · [Sources](docs/PROVENANCE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md)

## Study the tracks

Choose moduli m,n each between 2 and 9 inclusive, and remainders a,b satisfying 0≤a<m and 0≤b<n. In the native draft controls, changing a modulus updates its associated remainder bound without silently overwriting the chosen remainder. Invalid typed values clear the draft marks and disable Apply. Applying a valid distinct draft changes the applied tracks. Undo restores the prior applied snapshot, while Reset returns to the original compatible shared-divisor example. The preset choices are drafts until explicitly applied.

| m,a | n,b | Period | Common mark |
|---|---|---:|---:|
| 4,1 | 6,3 | 12 | 9 |
| 4,0 | 6,1 | 12 | None |
| 5,2 | 7,3 | 35 | 17 |
| 9,8 | 9,8 | 9 | 8 |
| 2,0 | 2,0 | 2 | 0 |
| 8,7 | 9,8 | 72 | 71 |

The first example contains three A positions 1,5,9 and two B positions 3,9. Their shared position is 9. The common divisor is 2, and the shared period is 12. The no-overlap example instead uses A positions 0,4,8 and B positions 1,7. These two tracks occupy different parity classes, so no mark occurs on both. The equal-modulus case still has one shared mark when the declared remainders agree. The zero example is a real solution at zero rather than an absent result.

## Exact bounded model

The greatest common divisor d is computed by repeated remainder division, and the shared period P=m×n/d. Generate A starting from a in increments of m, while the value is less than P. Generate B similarly from b in increments of n. The intersection gives all shared marks in the bounded period. A solution implies d divides a−b. Conversely the generalized two-congruence compatibility property guarantees existence when d divides a−b. Two distinct solutions within this half-open period cannot exist: their difference would be divisible by both moduli and hence by their least common multiple P, yet has absolute value less than P.

The diagrams use the same SVG viewBox, but independently normalize their period to xpx=20+280x/(P−1). Circle centers lie at y40, square centers at y90, and a shared mark is represented by a vertical line between y25 and105 at its exact normalized horizontal coordinate. The table provides the integer positions explicitly even when a dense diagram is small. Numeric receipts are exact integers; diagram coordinates are display-only.

```mermaid
flowchart TD
 A[Declared moduli and residues] --> B{Valid bounds?}
 B -- No --> C[Retain applied tracks]
 B -- Yes --> D[Compute gcd and common period]
 D --> E[Generate two ascending mark lists]
 E --> F[Intersect the lists]
 F --> G[Show exact table and alignment diagram]
 G --> H[Apply snapshot / undo / reset]
```

## Run and verify

Serve site directory over HTTP. Runtime has no dependencies. Node24 npm test examines every bounded combination of moduli and residues. The independent oracle searches for the first common multiple by brute iteration; then scans every integer position in that period using direct remainder equality. It compares both actual tracks and shared marks, verifies gcd by divisor enumeration, and tests display-coordinate round trips, validity and snapshot contracts.

Hosted browser fixture checks actual rendered marks and coordinates at four widths × two motion settings, native keyboard and touch, draft isolation, invalid remainder after modulus change, exact zero and last-position alignments, history, strict viewport and scrollable local table, custom404 and page errors. These are intended gates until actual hosted evidence.

## Sources and limits

Cornell mathematics [number theory notes](https://pi.math.cornell.edu/~hatcher/TN/TNbook.pdf), section on simultaneous congruences, support the factual general congruence mathematics. All examples, artwork, code and UI are independently written; no copied source, diagrams or text. NASA Space Apps Create Your Own Challenge is broad independent educational inspiration only, not entry or affiliation. No external runtime, persistence, private information, audio or deployment service beyond static Pages.

[Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md). Public source availability does not grant a distribution license.
