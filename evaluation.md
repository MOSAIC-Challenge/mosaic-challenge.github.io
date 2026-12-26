---
title: Evaluation Plan
lead: "MOSAIC gives every evaluated language equal weight in accuracy and ranks computational efficiency separately for CPU, GPU, and API systems."
permalink: /evaluation/
---

<div class="notice"><strong>Protocol status:</strong> The accuracy metrics, language weighting, task weights, computational categories, hybrid-system accounting, and ranking formula are confirmed. Submissions and results are hosted on <a href="{{ site.data.challenge.links.codabench }}">Codabench</a>.</div>

## Leaderboards and final ranking

MOSAIC publishes one accuracy leaderboard across all eligible systems and three category-specific accuracy–efficiency leaderboards. CPU, GPU, and API systems are not compared directly for efficiency.

| Leaderboard | Placement rule | Efficiency measure |
| --- | --- | --- |
| Main accuracy | Overall language-balanced accuracy | Reported, but does not affect placement |
| CPU | 75% category accuracy rank + 25% category efficiency rank | CPU core-hours per audio hour |
| GPU | 75% category accuracy rank + 25% category efficiency rank | GPU-hours per audio hour |
| API | 75% category accuracy rank + 25% category efficiency rank | Published-list-price USD per audio hour |

Within each computational category, every eligible system receives an **accuracy rank** and an **efficiency rank**. Rank 1 is best. The category ranking score is:

> **Final rank score = 0.75 × accuracy rank + 0.25 × efficiency rank**

Systems are ordered from the lowest final rank score to the highest. Published tables will show raw accuracy, raw resource use, both component ranks, the weighted rank score, and the final category rank.

### Tie handling

Accuracy takes priority in every tie, and calculations use full unrounded values.

- On the main accuracy leaderboard, systems are ordered by unrounded overall accuracy. An exact tie is resolved by computational category in the order **CPU, API, GPU**. Systems still identical share the rank.
- On a category leaderboard, a tied final rank score is resolved by accuracy rank, unrounded overall accuracy, efficiency rank, and then unrounded resource use—in that order. Systems still identical share the rank.
- Submission time is not a tie-breaker.

<nav class="page-jump-links" aria-label="Evaluation page sections">
  <strong>On this page</strong>
  <a href="#language-balanced-accuracy">Language-balanced accuracy</a>
  <a href="#accuracy-components">Accuracy components</a>
  <a href="#worked-accuracy-example">Worked example</a>
  <a href="#efficiency-measurement">Efficiency measurement</a>
  <a href="#eligibility-and-reproducibility">Eligibility</a>
</nav>

## Language-balanced accuracy

The public test package does not identify language pairs. The private references assign scoring contributions to **individual languages**, and every evaluated language receives equal weight regardless of its number of recordings, tokens, or hours.

<ol class="evaluation-steps">
  <li><strong>Group private references by language.</strong> After aligning a prediction with its private reference, the scorer gathers the relevant contributions for each individual language across the complete evaluation set.</li>
  <li><strong>Score each language.</strong> Speaker clustering, token language identification, switch points, and transcription are calculated separately for every evaluated language.</li>
  <li><strong>Macro-average languages.</strong> Each metric is averaged across the evaluated languages, giving every language one equal vote.</li>
  <li><strong>Combine the tasks.</strong> The three mandatory task scores receive equal one-third weights.</li>
</ol>

For a metric `m` and `L` evaluated languages:

> **Language-balanced metric = (m(1) + m(2) + … + m(L)) / L**

For example, suppose the private references contain English, Mandarin, and Spanish recordings, with English appearing alongside both other languages. All English contributions are combined into one `eng` result; Mandarin and Spanish receive their own results. English still receives only one share of the macro-average.

Language-pair and overall micro-averaged results may be published as diagnostics. They do not affect the headline accuracy score.

### How contributions are assigned to languages

| Measure | Language-level calculation |
| --- | --- |
| Speaker clustering | Recording-level B-cubed precision and recall are calculated from the global clustering, summarized for each reference language represented in a recording, and converted to one F1 score per language. A code-switched recording contributes to both represented languages. |
| Token language identification | Aligned lexical units are scored for their reference language. Precision, recall, and F1 are calculated per language and then macro-averaged. |
| Switch-point identification | Exact aligned token boundaries are scored per language. Boundaries adjacent to `amb` are excluded because `amb` neither creates nor bridges a switch point. |
| Transcription | Substitutions and deletions follow the reference unit's language. An insertion beside one language is assigned to it; an insertion exactly at a switch boundary is divided equally between the adjacent languages. |

Some private reference tokens may be labeled `amb` when their language cannot be reliably distinguished. Participants must still submit a concrete language prediction. For an `amb` reference token, either language recorded in its private `accepted_languages` field is correct, and its scoring weight is divided equally between those languages so the participant's choice cannot change the language balance.

The three task scores are then combined as:

> **Overall accuracy = (speaker-clustering score + language-identification score + transcription score) / 3**

## Accuracy components

[Compare the two organizer baselines]({{ '/baselines/' | relative_url }}) on the MOSAIC {{ site.data.dataset.version }} blind test set.

All three tasks are mandatory. A system must provide complete speaker-clustering, token-level language-identification, and speech-recognition outputs for every required test recording.

| Task | Language-balanced score | Share of overall accuracy |
| --- | --- | ---: |
| Speaker clustering | B-cubed F1 | 1/3 |
| Language identification | 50% token F1 + 50% switch-point F1 | 1/3 |
| Speech recognition | Transcription accuracy derived from Mixed Error Rate | 1/3 |

### Speaker clustering

Participant cluster identifiers are arbitrary but must be reused consistently across recordings. For each recording:

- B-cubed precision measures how much of its predicted cluster belongs to its reference speaker.
- B-cubed recall measures how much of that reference speaker's cluster was recovered.

The recording-level precision and recall values are summarized by language, converted to one B-cubed F1 per language, and macro-averaged.

### Language identification

Token F1 is calculated from aligned lexical units. Switch-point F1 uses exact aligned token boundaries; a predicted switch is correct only when it matches the reference boundary. There is no ±1-token tolerance.

> **Language-identification score = 0.50 × token F1 + 0.50 × switch-point F1**

Both component scores are language-balanced before they are combined. Token F1 and switch-point F1 therefore each contribute one sixth of overall accuracy.

### Speech recognition

For each language:

> **MER = (substitutions + deletions + insertions) / reference scoring units**

> **Transcription accuracy = max(0, 1 − MER)**

The final transcription score is the unweighted mean of the language-level transcription accuracies.

### Evaluation-package validation

Participants receive the blind-test WAV files and `manifest.jsonl`, but not the reference JSON files. A valid submission is one UTF-8 `predictions.jsonl` file containing exactly one schema-compatible JSON object for every blind-test utterance. Predictions are matched to private references by `utterance_id` after schema and package validation.

<details class="evaluation-details">
  <summary>Text normalization and scoring units</summary>
  <div>
    <p>The scorer applies the same deterministic normalization to references and predictions:</p>
    <ul>
      <li>Unicode NFKC normalization, Unicode casefolding, and whitespace normalization;</li>
      <li>sentence-punctuation removal;</li>
      <li>removal of internal apostrophes without splitting the word;</li>
      <li>conversion of hyphens and dashes to spaces;</li>
      <li>preservation of diacritics;</li>
      <li>exclusion of laughter, noise, silence, fillers, partial-word markers, timestamps, and annotation tags;</li>
      <li>character-level units for Han characters and Japanese kana/kanji; and</li>
      <li>word-level units for space-delimited writing systems, including Latin text embedded in CJK speech.</li>
    </ul>
    <p>Numbers are scored in the lexical form submitted; automatic multilingual conversion between digits and spoken number words is not applied. The JSON <code>tokens</code> array is authoritative for scoring, while <code>text</code> is the human-readable transcript.</p>
  </div>
</details>

## Worked accuracy example

Suppose the private references contain English, Mandarin, and Spanish, with English represented across recordings containing both other languages. The evaluator creates three summaries: `eng` across all applicable recordings, `cmn`, and `spa`.

| Language | Speaker B-cubed F1 | Token F1 | Switch-point F1 | MER | Transcription accuracy |
| --- | ---: | ---: | ---: | ---: | ---: |
| `eng` | 0.90 | 0.90 | 0.80 | 0.10 | 0.90 |
| `cmn` | 0.80 | 0.80 | 0.70 | 0.20 | 0.80 |
| `spa` | 0.70 | 0.70 | 0.60 | 0.30 | 0.70 |

First macro-average each measure across the three languages:

| Measure | Calculation | Result |
| --- | --- | ---: |
| Speaker clustering | `(0.90 + 0.80 + 0.70) / 3` | 0.80 |
| Token F1 | `(0.90 + 0.80 + 0.70) / 3` | 0.80 |
| Switch-point F1 | `(0.80 + 0.70 + 0.60) / 3` | 0.70 |
| Transcription | `(0.90 + 0.80 + 0.70) / 3` | 0.80 |

Then combine the language-identification components:

> **Language-identification score = 0.50 × 0.80 + 0.50 × 0.70 = 0.75**

Finally combine the three task scores:

> **Overall accuracy = (0.80 + 0.75 + 0.80) / 3 = 0.7833, or 78.33%**

The number of recordings or tokens for `eng`, `cmn`, and `spa` does not alter their equal weight.

## Efficiency measurement

Efficiency is self-reported for the complete evaluation-time inference pipeline. Teams must retain hardware, runtime, usage, pricing, and billing evidence supporting their report.

| Category | Definition | Ranked measure |
| --- | --- | --- |
| CPU | No GPU and no external inference API | `(runtime hours × physical cores used) / evaluation-audio hours` |
| GPU | GPU inference is permitted; supporting CPU preprocessing and postprocessing are permitted; no external inference API | Total runtime hours across all GPUs / evaluation-audio hours |
| API | External inference API; ordinary local formatting and file handling are permitted | Published-list-price evaluation cost / evaluation-audio hours |

Every eligible system processes the same evaluation-audio duration. Normalizing by audio hours therefore does not change the order within a category, but the normalized values make results easier to interpret and compare across releases.

### Measurement boundary

| Included | Excluded |
| --- | --- |
| Model loading | Installation |
| Preprocessing | Model downloading |
| Inference | Training and fine-tuning |
| Postprocessing | Manual development time |
| Writing final `predictions.jsonl` | — |
| API retries and failed requests | — |

Teams report the relevant hardware or provider, resource count, runtime, batch size, peak memory, operating system, software/model versions, and supporting evidence. API costs use the provider's published list price; free credits, private discounts, and taxes do not change the ranked cost.

### Hybrid systems

A system using more than one of CPU, GPU, and external API for substantive inference reports workload shares totaling 100%. Supporting CPU preprocessing and file handling allowed under the GPU and API definitions do not by themselves make a system hybrid.

The system enters the category with the largest workload share, even if that share is below 50%, and appears on only that category's accuracy–efficiency leaderboard.

> **Adjusted resource use = measured dominant-category resource use / dominant workload share**

For example, a system reporting 70% GPU workload and 2.1 measured GPU-hours receives:

> **2.1 / 0.70 = 3.0 adjusted GPU-hours**

This is a ranking proxy, not a physical conversion between unlike resource types. Teams must disclose all actual CPU, GPU, and API use and explain how workload shares were estimated. Training and fine-tuning costs are reported separately and do not count toward inference efficiency.

### Efficiency report

Every submission ZIP contains `predictions.jsonl`. Teams seeking an efficiency or combined ranking provide a strict three-line `efficiency.txt` summary and should also provide `efficiency-report.yml` for organizer review. The YAML report covers complete-pipeline runtime, hardware or API usage, optional batch-size information, peak memory, software/model versions, evidence, workload accounting, and the calculated efficiency value. Codabench and the private references supply the submission identity, utterance count, and evaluation-audio duration. The TXT summary supplies the computational category, adjusted efficiency, and matching unit for provisional leaderboard processing.

Performance and efficiency processing are independent. Valid predictions receive performance scores regardless of efficiency-report status. A valid `efficiency.txt` produces provisional efficiency and combined-ranking values immediately. The YAML report is non-blocking during automated scoring and is reviewed by the organizers before results become official.

<p><a class="button" href="{{ '/assets/templates/mosaic-efficiency-report-template.yml' | relative_url }}" download="mosaic-efficiency-report-template.yml">Download the YAML report template <span aria-hidden="true">↓</span></a></p>

The permitted category/unit pairs are `CPU` with `core_hours_per_audio_hour`, `GPU` with `gpu_hours_per_audio_hour`, and `API` with `usd_per_audio_hour`. Pure systems report a 100% share for one category. Hybrid systems complete every applicable section and the dominant-category adjustment fields. See the [Submission Guidelines]({{ '/submission/' | relative_url }}) for the exact package structure, TXT examples, and validation rules. The template may receive field-level refinements before the evaluation platform opens.

## Eligibility and reproducibility

Eligible submissions must:

- provide all three task outputs for every required test utterance;
- disclose external data, pretrained models, services, and other resources; and
- submit a valid efficiency summary for provisional efficiency or combined ranking, and substantiate the claim during organizer verification.

Organizers may audit top-ranked and randomly sampled submissions. A YAML warning is visible only to the submitting team and organizers, not as a public leaderboard annotation. Systems that cannot substantiate their reported results or resource use under the published verification criteria may have their efficiency value corrected or be excluded from official rankings and challenge results.
