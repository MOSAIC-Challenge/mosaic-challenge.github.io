---
title: Evaluation Plan
kicker: Resources
lead: "MOSAIC gives every evaluated language equal weight in accuracy and ranks computational efficiency separately for CPU, GPU, and API systems."
permalink: /evaluation/
---

{% include placeholder.html title="Preliminary evaluation design" text="The task metrics, equal weighting of evaluated languages, rank-based 75% accuracy / 25% efficiency formula, and category-specific cost units below describe the current evaluation design. Task-score aggregation, hybrid-system accounting, tie-breaking, and audit thresholds will be finalized before evaluation begins." %}

## Evaluation dimensions

The evaluation has three broad dimensions:

1. Performance on speaker clustering, language identification, and speech recognition.
2. Balanced performance across languages, with every evaluated language contributing equally to final accuracy.
3. Computational resources used by the complete inference pipeline.

All three accuracy tasks are mandatory and are evaluated together. MOSAIC does not have separate task-entry tracks: a system must provide speaker-clustering, token-level language-identification, and speech-recognition outputs for the complete test set to receive an official ranking.

## Language-balanced accuracy

Each accuracy metric is calculated separately for every evaluated language and then macro-averaged across languages. Every language therefore has one equal share of the final accuracy result, regardless of its audio duration, number of utterances, number of tokens, or frequency in the test set. In effect, each language has one equal vote in the accuracy calculation.

Language-pair results and overall micro-averaged results will also be reported as diagnostics, but they do not change the equal-language weighting of the headline accuracy score. The final scorer will document how bilingual and code-switched examples contribute to each language-specific result.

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

MOSAIC has one main accuracy leaderboard and three category-specific accuracy-efficiency leaderboards. The main leaderboard ranks all eligible systems solely by their overall language-balanced accuracy. CPU, GPU, and API systems receive separate category rankings and are not compared directly for efficiency.

| Leaderboard | Component ranks | Efficiency measurement |
| --- | --- | --- |
| Main accuracy | Overall accuracy rank only | Cost is reported but does not affect placement. |
| CPU | 75% category accuracy rank + 25% category efficiency rank | CPU core-hours per audio hour. |
| GPU | 75% category accuracy rank + 25% category efficiency rank | GPU-hours per audio hour. |
| API | 75% category accuracy rank + 25% category efficiency rank | USD per audio hour. |

Within each computational category, systems first receive two rank numbers:

1. **Accuracy rank:** systems are ordered by overall language-balanced accuracy, with rank 1 assigned to the highest accuracy.
2. **Efficiency rank:** systems are ordered by the applicable inference-cost measure, with rank 1 assigned to the most efficient eligible system.

The final rank score is:

**R = 0.75 × accuracy rank + 0.25 × efficiency rank**

Systems are ordered by this value from lowest to highest; the lowest value receives final rank 1 in its category. The published tables will show raw accuracy, raw inference cost, both component ranks, the weighted rank score, and the final category rank. The final tie-breaking procedure will be published before evaluation begins.

## Cost-measurement protocol

Cost reporting covers the complete processing of the evaluation audio, including preprocessing, inference, and postprocessing:

- **CPU submissions** report processing time and hardware specifications; cost is summarized as CPU core-hours per audio hour.
- **GPU submissions** report processing time and hardware specifications; cost is summarized as GPU-hours per audio hour.
- **API submissions** report actual billed charges, provider information, and usage logs; cost is summarized as USD per audio hour.
- **Hybrid systems** disclose both local resource use and external API charges. Their final accounting procedure remains in preparation.

Training and fine-tuning costs are reported separately and do not count toward the inference-efficiency score.

## Eligibility and reproducibility

Eligible submissions must provide all three task outputs for every required test utterance, disclose external resources, and submit a complete cost report. Organizers may audit finalists and randomly sampled submissions. Systems that cannot reproduce their reported results or costs within the published verification criteria may be excluded from award consideration.

Detailed hardware reporting, hybrid-system category assignment and cost accounting, tie-breaking, and audit thresholds remain preliminary and will be published before the challenge opens.
