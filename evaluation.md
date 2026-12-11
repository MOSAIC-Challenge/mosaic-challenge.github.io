---
title: Evaluation Plan
kicker: Resources
lead: "MOSAIC combines task accuracy, consistency across language pairs, and computational efficiency while keeping CPU, GPU, and API systems in separate cost categories."
permalink: /evaluation/
---

{% include placeholder.html title="Preliminary evaluation design" text="The task metrics, 75% accuracy / 25% efficiency weighting, and category-specific cost units below come from the current challenge proposal. Accuracy-component weights, cost normalization, hybrid-system accounting, tie-breaking, and audit thresholds will be finalized before evaluation begins." %}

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

| Task | Primary metric | Secondary reporting |
| --- | --- | --- |
| Speaker clustering | B-cubed F1 | Seen-speaker identification accuracy, where applicable. |
| Language identification | Token-level macro-F1 | Token-language accuracy and switch-point precision, recall, and F1. |
| Speech recognition | Mixed error rate (MER) | Per-language token error rate and recognition errors near switch points. |

Speaker-cluster labels are arbitrary and are compared with reference speakers in a permutation-invariant manner. Language-identification scoring uses aligned lexical units, including the reference-only `amb` handling described above. Switch points must match the exact aligned lexical boundary; there is no plus-or-minus-one-token tolerance.

The scorer will normalize reference and hypothesis text identically. Planned rules include Unicode NFKC normalization, casefolding, punctuation removal, character-like scoring for Han characters and Japanese kana/kanji, and word scoring for other supported scripts. Additional split/merge and number-normalization behavior is still being implemented and tested.

## Leaderboards and ranking

MOSAIC plans one main accuracy leaderboard and three separate accuracy-efficiency leaderboards. The main leaderboard ranks all eligible systems solely by accuracy. CPU, GPU, and API systems are ranked within their own computational categories and are not compared directly across categories.

| Leaderboard | Ranking criterion | Cost measurement |
| --- | --- | --- |
| Main accuracy | 100% accuracy | Cost is not included. |
| CPU | 75% accuracy + 25% efficiency | CPU core-hours per audio hour. |
| GPU | 75% accuracy + 25% efficiency | GPU-hours per audio hour. |
| API | 75% accuracy + 25% efficiency | USD per audio hour. |

For each computational category, the proposed ranking score is:

**S = 0.75A + 0.25E**

Here, **A** is the normalized overall accuracy score and **E** is the normalized computational-efficiency score within the applicable category. The final accuracy-component weights and exact mapping from measured cost to the efficiency score will be published before evaluation begins.

## Cost-measurement protocol

Cost reporting covers the complete processing of the evaluation audio, including preprocessing, inference, and postprocessing:

- **CPU submissions** report processing time and hardware specifications; cost is summarized as CPU core-hours per audio hour.
- **GPU submissions** report processing time and hardware specifications; cost is summarized as GPU-hours per audio hour.
- **API submissions** report actual billed charges, provider information, and usage logs; cost is summarized as USD per audio hour.
- **Hybrid systems** disclose both local resource use and external API charges. Their final accounting procedure remains in preparation.

Training and fine-tuning costs are reported separately and do not count toward the inference-efficiency score.

## Eligibility and reproducibility

Eligible submissions must provide predictions for all required test utterances, disclose external resources, and submit a complete cost report. Organizers may audit finalists and randomly sampled submissions. Systems that cannot reproduce their reported results or costs within the published verification criteria may be excluded from award consideration.

Detailed hardware normalization, hybrid-system cost accounting, statistical tie-breaking, and audit thresholds remain preliminary and will be published before the challenge opens.
