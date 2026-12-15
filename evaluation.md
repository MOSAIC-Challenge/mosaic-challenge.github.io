---
title: Evaluation Plan
kicker: Resources
lead: "MOSAIC gives every evaluated language equal weight in accuracy and ranks computational efficiency separately for CPU, GPU, and API systems."
permalink: /evaluation/
---

{% include placeholder.html title="Accuracy and core efficiency protocol confirmed" text="The accuracy components, language weighting, task weights, participant-reported CPU/GPU/API measures, hybrid-system accounting, category definitions, and ranking formula below are confirmed. The final reporting template and audit thresholds remain in preparation." %}

## Evaluation dimensions

The evaluation has three broad dimensions:

1. Performance on speaker clustering, language identification, and speech recognition.
2. Balanced performance across languages, with every evaluated language contributing equally to final accuracy.
3. Computational resources used by the complete inference pipeline.

All three accuracy tasks are mandatory and are evaluated together. MOSAIC does not have separate task-entry tracks: a system must provide speaker-clustering, token-level language-identification, and speech-recognition outputs for the complete test set to receive an official ranking.

## Language-balanced accuracy

Each accuracy metric is calculated separately for every evaluated language and then macro-averaged across languages. Every language therefore has one equal share of the final accuracy result, regardless of its audio duration, number of utterances, number of tokens, or frequency in the test set. In effect, each language has one equal vote in the accuracy calculation.

Language-pair directories organize the submission files and define the two allowed token labels; they are not the units used for the headline average. For scoring, results are regrouped by individual language across every pair containing that language. For example, English results from both `eng-cmn` and `eng-spa` contribute to one English summary, while Mandarin and Spanish receive their own summaries. English still receives only one equal share of the final macro-average.

Language-pair results and overall micro-averaged results will also be reported as diagnostics, but they do not change the equal-language weighting of the headline accuracy score. Code-switched examples contribute to the summaries for each reference language present in the recording.

The three required task scores receive equal weight:

**Overall accuracy = (speaker-clustering score + language-identification score + transcription score) / 3**

Speaker clustering, language identification, and transcription therefore each contribute one third of overall accuracy.

## Blind-test scoring

Participants receive the test WAV files and the release manifest, but not the reference JSON files. A valid submission contains exactly one same-stem JSON prediction for every test WAV. Predictions are matched to the private references by `utterance_id` after schema and package-level validation.

{% include amb-scoring-note.html %}

The scoring weight of an `amb` reference token is divided equally among the declared languages, so the participant's choice cannot shift language weights. An `amb` reference does not create or bridge a switch point, and boundaries adjacent to it are excluded from switch-point scoring.

## Accuracy components

| Task | Confirmed score | Share of overall accuracy |
| --- | --- | --- |
| Speaker clustering | Language-balanced B-cubed F1 | 1/3 |
| Language identification | 50% language-balanced token F1 + 50% language-balanced switch-point F1 | 1/3 |
| Speech recognition | Language-balanced transcription accuracy derived from Mixed Error Rate (MER) | 1/3 |

### Speaker clustering

Speaker-cluster labels are arbitrary: participants may use any identifiers as long as they are reused consistently. For each recording, B-cubed precision measures how much of its predicted cluster belongs to its reference speaker, while B-cubed recall measures how much of the reference speaker's complete cluster was recovered.

The recording-level values are calculated against the global predicted and reference clusterings. They are then averaged within each reference language present in the recording, converted to one B-cubed F1 per language, and macro-averaged across languages. A code-switched recording contributes to each reference-language summary in which it appears.

### Language identification

Token-level F1 is calculated from aligned lexical units separately for every language and macro-averaged across languages. Switch-point precision, recall, and F1 use exact aligned token boundaries: a predicted switch is correct only when it occurs at the same boundary as the reference switch. There is no plus-or-minus-one-token tolerance.

Both results contribute equally:

**Language-identification score = 0.50 × token F1 + 0.50 × switch-point F1**

Each result is language-balanced before the two are combined. Because language identification contributes one third of overall accuracy, token F1 and switch-point F1 each contribute one sixth of overall accuracy.

### Speech transcription

For each language, Mixed Error Rate is calculated as:

**MER = (substitutions + deletions + insertions) / reference scoring units**

The higher-is-better language score is:

**Transcription accuracy = max(0, 1 − MER)**

Substitutions and deletions are assigned to the reference unit's language. An insertion beside one language is assigned to that language; an insertion exactly at a switch boundary is divided equally between the adjacent languages. A reference `amb` unit is divided equally among the file's declared languages. The final transcription score is the unweighted mean of the resulting language-level transcription accuracies.

### Text normalization

The scorer applies the same deterministic normalization to references and predictions:

- Unicode NFKC normalization and Unicode casefolding;
- whitespace normalization;
- sentence-punctuation removal;
- removal of internal apostrophes without splitting the word;
- conversion of hyphens and dashes to spaces;
- preservation of diacritics;
- exclusion of laughter, noise, silence, fillers, partial-word markers, timestamps, and annotation tags;
- character-level units for Han characters and Japanese kana/kanji; and
- word-level units for space-delimited writing systems, including Latin text embedded in CJK speech.

Numbers are scored in the lexical form submitted: automatic multilingual conversion between digits and spoken number words is not applied. The JSON `tokens` array is authoritative for scoring; the `text` field remains the human-readable transcript.

## Worked accuracy example

Suppose the submission contains `eng-cmn` and `eng-spa` directories. The evaluator combines the relevant scoring units into three language summaries: `eng` across both directories, `cmn` from `eng-cmn`, and `spa` from `eng-spa`. After language-level scoring, the system receives:

| Language | Speaker B-cubed F1 | Token F1 | Switch-point F1 | MER | Transcription accuracy |
| --- | ---: | ---: | ---: | ---: | ---: |
| `eng` | 0.90 | 0.90 | 0.80 | 0.10 | 0.90 |
| `cmn` | 0.80 | 0.80 | 0.70 | 0.20 | 0.80 |
| `spa` | 0.70 | 0.70 | 0.60 | 0.30 | 0.70 |

First, each measure is macro-averaged across languages:

- **Speaker-clustering score:** `(0.90 + 0.80 + 0.70) / 3 = 0.80`
- **Token F1:** `(0.90 + 0.80 + 0.70) / 3 = 0.80`
- **Switch-point F1:** `(0.80 + 0.70 + 0.60) / 3 = 0.70`
- **Transcription score:** `(0.90 + 0.80 + 0.70) / 3 = 0.80`

The language-identification score combines its two measures equally:

**Language-identification score = 0.50 × 0.80 + 0.50 × 0.70 = 0.75**

Finally, the three required task scores receive equal weight:

**Overall accuracy = (0.80 + 0.75 + 0.80) / 3 = 0.7833, or 78.33%**

The different numbers of recordings or tokens available for `eng`, `cmn`, and `spa` do not alter their equal weight. Although `eng` appears in two language-pair directories, it contributes one language-level score rather than receiving double weight.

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

Systems are ordered by this value from lowest to highest; the lowest value receives final rank 1 in its category. The published tables will show raw accuracy, raw inference cost, both component ranks, the weighted rank score, and the final category rank. Ties follow the accuracy-first rules below.

## Tie handling

Accuracy takes priority when ranking values tie. Calculations use full unrounded values even when the public table displays rounded percentages or costs.

On the main accuracy leaderboard, systems are ordered first by unrounded overall accuracy. If overall accuracy is exactly equal, the computational-category preference is **CPU, then API, then GPU**. If all applicable accuracy and resource measures remain identical, systems share the rank.

Within a CPU, GPU, or API category board, a tie in the weighted final rank score is resolved by:

1. better accuracy rank;
2. higher unrounded overall accuracy;
3. better efficiency rank; and
4. lower unrounded resource use or API cost.

If the systems remain identical after these comparisons, they receive a shared final rank. Submission time is not an official tie-breaker.

## Cost-measurement protocol

Efficiency measurements are participant-reported and cover the complete processing of the evaluation audio, including preprocessing, inference, and postprocessing. Teams must retain enough hardware, runtime, usage, and billing information to support their reports.

### Category definitions

- **CPU:** the inference pipeline uses no GPU and no external inference API.
- **GPU:** GPU inference is permitted; CPU preprocessing and postprocessing are permitted. External inference APIs are not permitted.
- **API:** an external inference API is used; ordinary local formatting and file handling are permitted.

A team may enter separate systems in multiple categories. Each category entry requires its own complete predictions and self-reported efficiency record, and only one official result per team is retained in each category. A hybrid system is assigned to the category representing its largest reported share of substantive inference workload, following the accounting rule below.

### Measurement boundary

Measured evaluation-time work includes model loading, preprocessing, inference, postprocessing, writing the final prediction JSON files, and any API retries or failed requests. Installation, model downloading, training, fine-tuning, and manual development time are excluded.

### CPU

**CPU efficiency = (runtime hours × physical CPU cores used) / evaluation-audio hours**

The unit is CPU core-hours per audio hour. Teams report the CPU model, physical cores and threads used, RAM, operating system, runtime, batch size, peak memory, and software/model versions.

### GPU

**GPU efficiency = total runtime hours across all GPUs used / evaluation-audio hours**

The unit is GPU-hours per audio hour. If multiple GPUs operate for the full run, each device's runtime is included. Teams report each GPU model, device count, memory, runtime, batch size, peak GPU memory, supporting CPU/RAM, and software/model versions. GPU models are disclosed alongside the self-reported measurement.

### API

**API efficiency = total evaluation-time API cost / evaluation-audio hours**

The unit is USD per audio hour. Cost is calculated from the provider's published list price for the reported evaluation-time usage; free credits, private discounts, and taxes do not alter the ranked cost. Teams report the provider, model or service version, pricing tier, usage units or request totals, applicable published prices, currency information, and any local formatting or file-handling resources.

Every eligible system processes the same evaluation-audio duration. Dividing by that common duration therefore does not change the efficiency order within a category: ranking by adjusted total CPU core-hours, GPU-hours, or API cost gives the same order as ranking by the corresponding per-audio-hour value. The organizers retain the normalized values because they are easier to interpret and compare across evaluation releases.

### Hybrid systems

Systems using more than one of CPU, GPU, and external API for substantive model inference must report workload shares for all three categories; the shares must sum to 100%. Ordinary supporting CPU preprocessing, postprocessing, formatting, and file handling permitted under the GPU and API definitions do not by themselves make a system hybrid.

The system is placed on the leaderboard corresponding to its largest reported workload share, even when that share is not greater than 50%. For example, shares of 40% GPU, 35% API, and 25% CPU place the system on the GPU board. A hybrid system appears on only that category's accuracy-efficiency leaderboard.

Its adjusted dominant-category resource use is:

**Adjusted resource use = measured dominant-category resource use / dominant workload share**

The workload share is expressed as a decimal. For example, if GPU inference represents 70% of the reported workload and the system uses 2.1 GPU-hours, its adjusted resource use is:

**2.1 GPU-hours / 0.70 = 3.0 adjusted GPU-hours**

The GPU efficiency value is then 3.0 divided by the common evaluation-audio hours. The same adjustment applies to CPU core-hours or published-list-price API cost when CPU or API is the largest category. This adjusted value is a ranking proxy under the assumption that the dominant resource performed the entire workload; it is not a physical conversion between unlike resource types.

Teams must disclose all actual CPU, GPU, and API use, explain how they estimated each workload share, and retain supporting logs. The organizers may audit the reported shares and resource totals.

Training and fine-tuning costs are reported separately and do not count toward the inference-efficiency score.

### Reporting template

Each category entry must include one completed efficiency report. The shared template records team and submission identifiers, evaluation-audio duration, complete-pipeline runtime, batch size, hardware or API usage, peak memory, software/model versions, supporting evidence, and the final calculated efficiency value.

<p><a class="button" href="{{ '/assets/templates/mosaic-efficiency-report-template.yml' | relative_url }}" download="mosaic-efficiency-report-template.yml">Download the YAML report template <span aria-hidden="true">↓</span></a></p>

Complete every category section used by the system. Pure systems report a 100% share for one category; hybrid systems complete all applicable sections and the dominant-category adjustment fields. The template is versioned and may receive field-level refinements before the evaluation platform opens.

## Eligibility and reproducibility

Eligible submissions must provide all three task outputs for every required test utterance, disclose external resources, and submit a complete cost report. Organizers may audit top-ranked and randomly sampled submissions. Systems that cannot substantiate their reported results or costs within the published verification criteria may be excluded from the official rankings and published challenge results.

Field-level refinements to the reporting template and audit thresholds remain preliminary and will be published before the challenge opens.
