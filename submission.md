---
title: Submit and Leaderboard
lead: "Prepare a complete MOSAIC submission, upload it through Codabench, and follow the challenge results."
permalink: /submission/
---

<div class="notice">
  <strong>Submission platform:</strong> MOSAIC submissions and results are hosted on Codabench. The evaluation phase opens on 30 December 2026. Teams may review the competition, download the starting kit, and prepare their package now.
</div>

<div class="button-row">
  <a class="button" href="{{ site.data.challenge.links.codabench }}">Open MOSAIC on Codabench <span aria-hidden="true">↗</span></a>
</div>

## Codabench submissions and results

Codabench is the official platform for uploading evaluation submissions and viewing MOSAIC results. Its **Files** section provides the starting kit, **My Submissions** accepts the completed ZIP package while the evaluation phase is active, and **Results** displays the available rankings and metric columns.

The main leaderboard orders eligible systems by language-balanced overall accuracy. Separate CPU, GPU, and API leaderboards combine accuracy rank and efficiency rank using the confirmed 75%–25% ranking formula. See the [Evaluation Plan]({{ '/evaluation/' | relative_url }}) for metric definitions, efficiency accounting, and tie handling.

During evaluation, participants can view only their own results. Preliminary public rankings will use anonymous team identifiers. Final public results may associate a team name and affiliation with its identifier when the team chooses to do so.

## Overview

Participating teams receive the blind-test WAV files and `manifest.jsonl`, but not the reference JSON files. Each submission is one ZIP archive containing the required `predictions.jsonl` file. Teams seeking an efficiency or combined ranking also include `efficiency.txt`; they should additionally provide `efficiency-report.yml` for organizer review and verification. Predictions are matched to the organizers' private references by `utterance_id` after structural and package-level validation.

Each prediction must contain all three required outputs: a speaker-cluster assignment, token-level language labels, and the speech transcript. Teams cannot select a subset of tasks, and partial-task submissions are not eligible for an official ranking.

No audio files should be returned with a submission. Place all submitted files at the root of the ZIP archive; do not enclose them in an additional directory.

## Submission package

```text
submission.zip
├── predictions.jsonl       # required for performance scoring
├── efficiency-report.yml   # requested for organizer review and verification
└── efficiency.txt          # required for provisional efficiency and combined rankings
```

### Predictions

`predictions.jsonl` contains exactly 50,685 lines:

```text
predictions.jsonl
```

Each non-empty line must be an independent JSON object. Include every ID from the blind `manifest.jsonl` exactly once. Do not wrap the records in an outer array, and do not place commas between lines. Separate JSON files per recording are not accepted.

Two illustrative lines from one `predictions.jsonl` file are shown below:

```jsonl
{"utterance_id":"utt_abcdefghijklmnop","audio":"utt_abcdefghijklmnop.wav","speaker_id":"cluster_7","text":"hello bonjour","tokens":[{"token":"hello","language":"eng"},{"token":"bonjour","language":"fra"}]}
{"utterance_id":"utt_qrstuvwxyzabcdef","audio":"utt_qrstuvwxyzabcdef.wav","speaker_id":"cluster_2","text":"thank you","tokens":[{"token":"thank","language":"eng"},{"token":"you","language":"eng"}]}
```

| Field | Submission requirement |
| --- | --- |
| `utterance_id` | Copy the identifier from the blind manifest. It must exactly match the audio filename without `.wav`, including capitalization. |
| `audio` | Copy the WAV filename from the manifest, including `.wav` and without a directory path. |
| `speaker_id` | Supply one predicted speaker-cluster ID for the recording and reuse it consistently for recordings assigned to the same speaker. |
| `text` | Supply the system's human-readable transcript. |
| `tokens` | Supply the ordered lexical scoring units and a concrete language label for every token. This array is authoritative for scoring. |

[Download the current JSON Schema]({{ '/schema.json' | relative_url }})

### Full efficiency report

`efficiency-report.yml` is the complete self-reported computational record used by the organizers to review and verify a system's efficiency claim. It documents hardware or API details, runtime, workload shares, memory, software and model versions, pricing, supporting evidence, and the attestation. Pure systems complete one computational category with a 100% workload share. Hybrid systems complete every applicable section and report workload shares totaling 100%. Codabench supplies the submitter and submission identifiers, while the scorer obtains the utterance count and evaluation-audio duration from the private reference data; participants do not enter those values in the report. A missing, incomplete, or older YAML report does not prevent provisional ranking when `efficiency.txt` is valid, but the organizers may request corrections or evidence before results are made official.

<p><a class="button" href="{{ '/assets/templates/mosaic-efficiency-report-template.yml' | relative_url }}" download="efficiency-report.yml">Download the YAML report template <span aria-hidden="true">↓</span></a></p>

The GPU sample ZIP includes example predictions, a commented efficiency report, and its matching efficiency summary. The values are illustrative. A real submission must include your own measurements and predictions for every blind-test recording.

<p><a class="button" href="{{ '/assets/templates/MOSAIC_2027_Sample_Submission_GPU.zip' | relative_url }}" download>Download the GPU sample submission <span aria-hidden="true">↓</span></a></p>

### Efficiency summary

`efficiency.txt` is the strict machine-readable summary used to place and rank the system provisionally on the applicable efficiency leaderboard. It is the only efficiency file required for automated efficiency and combined-ranking output, and contains exactly three `key=value` lines with no additional prose:

```text
category=GPU
adjusted_efficiency=0.05003
unit=gpu_hours_per_audio_hour
```

Use **computational category** rather than task or track: all systems must still complete the three required scientific tasks.

| Permitted `category` | Required `unit` | Ranked quantity |
| --- | --- | --- |
| `CPU` | `core_hours_per_audio_hour` | Physical CPU core-hours per evaluation-audio hour |
| `GPU` | `gpu_hours_per_audio_hour` | GPU-hours per evaluation-audio hour |
| `API` | `usd_per_audio_hour` | Published-list-price USD per evaluation-audio hour |

CPU example:

```text
category=CPU
adjusted_efficiency=1.482
unit=core_hours_per_audio_hour
```

GPU example:

```text
category=GPU
adjusted_efficiency=0.05003
unit=gpu_hours_per_audio_hour
```

API example:

```text
category=API
adjusted_efficiency=0.3175
unit=usd_per_audio_hour
```

For a pure CPU, GPU, or API system, `adjusted_efficiency` equals its reported category efficiency. A hybrid system enters the category with the largest workload share. Its adjusted efficiency is the measured dominant-category efficiency divided by the dominant workload share expressed as a proportion. For example, if GPU accounts for 70% of the workload and measured GPU use is `0.03502` GPU-hours per audio hour:

> **0.03502 / 0.70 = 0.05003 adjusted GPU-hours per audio hour**

The detailed workload shares, evidence, and calculation must also appear in `efficiency-report.yml`.

<p><a class="button" href="{{ '/assets/templates/mosaic-efficiency-summary.txt' | relative_url }}" download="efficiency.txt">Download the efficiency summary example <span aria-hidden="true">↓</span></a></p>

## Token and language requirements

- Include lexical scoring units only.
- Omit punctuation, laughter, noise, silence, fillers, partial-word markers, and annotation tags.
- Use lowercase, three-letter ISO 639-3 individual-language codes, with three exceptions: Submit `msa` for Malay, `ara` for Arabic (including Egyptian Arabic), and `swa` for Swahili. Codes can be verified in the [official ISO 639-3 code table](https://iso639-3.sil.org/code_tables/639/data).
- Language-pair metadata is not provided for evaluation recordings. Systems must determine which languages are present and submit their best language prediction for every token.
- Split clearly mixed-script forms into language-bearing scoring units. For example, `准备ing` becomes `准/cmn`, `备/cmn`, and `ing/eng`.
- Do not include recording-level or token-level timestamps.

{% include amb-scoring-note.html %}

## Package validation

Performance and efficiency are processed independently. A valid prediction file receives performance scores even when efficiency information is missing or needs organizer review. A valid `efficiency.txt` also produces provisional efficiency and combined-ranking values. Problems in `efficiency-report.yml` are shown privately to the submitting team as organizer-review notices; they do not suppress the provisional numerical result.

The published JSON Schema checks each line's prediction object. For performance scoring, the submission validator requires that:

- the ZIP root contains `predictions.jsonl` and no unrecognized files or directories;
- `predictions.jsonl` contains exactly one object for every expected blind-test WAV;
- every prediction contains all three required task outputs;
- there are no missing or extra utterances;
- `audio` and `utterance_id` agree with the blind manifest;
- every language label is a permitted lowercase ISO 639-3 code;
- participant files contain no `amb` tokens; and
- speaker-cluster identifiers are used consistently across files.

For provisional efficiency eligibility, `efficiency.txt` must use a permitted uppercase category with the corresponding unit and a finite non-negative decimal value. Codabench reads that declared value directly for provisional ranking. The YAML report is reviewed separately and may be used to confirm, correct, or exclude a result before official rankings are frozen.

Submissions that fail prediction structure, schema, coverage, or task-completeness validation are rejected and receive no performance score. Missing or malformed predictions; missing task outputs; malformed JSON lines; schema violations; duplicate or unknown utterance IDs; invalid language labels; and participant-produced `amb` labels are performance-validation failures. A missing or invalid `efficiency.txt` produces an accuracy-only result. A valid `efficiency.txt` produces a **provisional** efficiency result even if the YAML report is missing, incomplete, older, or inconsistent. The organizers do not insert default predictions or assign a substitute zero score.

A structurally valid prediction that is scientifically wrong is scored normally: incorrect speaker clusters, token languages, switch points, and transcript units reduce the corresponding metrics. The organizers plan to provide an automated validator so teams can check structure, filenames, coverage, and language labels before upload.

## Submission attempts and official entries

- Each team receives five submission attempts per computational category during evaluation.
- An upload with invalid predictions is rejected but still consumes one attempt. A submission with valid predictions but no valid `efficiency.txt` receives an accuracy-only result. A valid `efficiency.txt` receives provisional efficiency and combined-ranking values while its full report awaits organizer verification.
- The best eligible submission from each team is retained as that team's single official result in the applicable category.
- A team may enter separate complete systems in the CPU, GPU, and API categories.
- Every category entry must provide all three required task outputs and its own efficiency report.

## Participation requirements

{% include training-data-policy.html %}

Systems must operate automatically. Participants must disclose pretrained models, services, and other resources and provide enough information to support reproducibility checks. Selected submissions may be asked for additional implementation materials.

Participants seeking inclusion on a CPU, GPU, or API accuracy-efficiency leaderboard must also submit a complete self-reported inference-cost record. CPU reports support the calculation of physical core-hours per audio hour; GPU reports support GPU-hours per audio hour; API reports apply the provider's published list price to reported evaluation usage and support USD per audio hour. Hybrid systems report CPU, GPU, and API workload shares totaling 100% and enter the category with the largest share. Their measured dominant-category resource use is divided by that share to obtain the adjusted ranking value. Training and fine-tuning costs are reported separately from evaluation-time inference costs. Batch size is optional and may be reported as a number or a concise description. API retry and failure counts apply only to systems that use an external API.

Upload the completed ZIP through **My Submissions** on Codabench after the evaluation phase opens. The reporting template may receive field-level refinements before evaluation opens; any revision will be announced on the challenge website and reflected in the starting kit.
