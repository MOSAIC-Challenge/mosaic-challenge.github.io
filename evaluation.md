---
title: Evaluation Plan
kicker: Resources
lead: "The organizers are finalizing task metrics, pair-level reporting, computational efficiency measurement, and reproducibility checks."
permalink: /evaluation/
---

{% include placeholder.html title="Combined ranking details in preparation" text="Task-level metrics and pair-balanced reporting are defined below. Final metric-category weights, computational cost normalization, tie-breaking, and audit procedures will be published before evaluation begins." %}

## Evaluation dimensions

The evaluation has three broad dimensions:

1. Performance on speaker clustering, language identification, and speech recognition.
2. Consistency across language pairs, including visibility into weaker-performing pairs.
3. Computational resources used by the complete inference pipeline.

## Pair-balanced reporting

Accuracy-oriented results are calculated separately for every declared language pair. The headline value for each metric is the unweighted macro-average of its pair-level results, so every pair contributes equally regardless of its hours, utterance count, or number of reference events. Pair-level results and overall micro results will also be reported as diagnostics.

## Blind-test scoring

Participants receive the test WAV files and the release manifest, but not the reference JSON files. A valid submission contains exactly one same-stem JSON prediction for every test WAV. Predictions are matched to the private references by `utterance_id` after schema and package-level validation.

Participant language labels must always be a concrete best guess from the file's declared language pair. Participant submissions may not use `amb`. A private reference may label a token `amb` when its language identity cannot be resolved reliably between the two declared languages. For that aligned token, either language listed in the reference token's `accepted_languages` field is scored as correct. An `amb` reference does not create or bridge a switch point.

## Planned task metrics

- **Speaker clustering:** B-cubed F1. Cluster labels are arbitrary and are compared with reference speakers in a permutation-invariant manner.
- **Language identification:** token-language results based on aligned lexical scoring units, including the reference-only `amb` handling described above.
- **Switch points:** precision, recall, and F1 at exact aligned lexical boundaries. There is no plus-or-minus-one-token tolerance.
- **Speech recognition:** mixed text error after common multilingual normalization.

The scorer will normalize reference and hypothesis text identically. Planned rules include Unicode NFKC normalization, casefolding, punctuation removal, character-like scoring for Han characters and Japanese kana/kanji, and word scoring for other supported scripts. Additional split/merge and number-normalization behavior is still being implemented and tested.

The relative weights of metric categories in any final combined challenge score remain undecided.
