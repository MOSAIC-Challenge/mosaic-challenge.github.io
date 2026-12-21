---
title: Submission Guidelines
lead: "Prepare one complete JSONL submission with one schema-compatible prediction object per blind-test utterance."
permalink: /submission/
---

{% include placeholder.html title="Submission platform in preparation" text="The official platform, archive filename, validation utility, and final computational-cost reporting template will be published before evaluation begins. The submission-attempt and result-visibility rules below are confirmed." link="/dates/" %}

## Overview

Participating teams receive the blind-test WAV files and `manifest.jsonl`, but not the reference JSON files. Teams must submit one UTF-8 file named `predictions.jsonl` containing exactly one complete JSON object per blind-test utterance. Predictions are matched to the organizers' private references by `utterance_id` after structural and package-level validation.

Each prediction must contain all three required outputs: a speaker-cluster assignment, token-level language labels, and the speech transcript. Teams cannot select a subset of tasks, and partial-task submissions are not eligible for an official ranking.

No audio files should be returned with a submission. The platform-specific upload procedure will be added here when the submission platform is confirmed.

## Required prediction file

Submit exactly one file containing 50,685 lines:

```text
submission/
└── predictions.jsonl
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

## Token and language requirements

- Include lexical scoring units only.
- Omit punctuation, laughter, noise, silence, fillers, partial-word markers, and annotation tags.
- Use lowercase three-letter ISO 639-3 language codes. Codes can be verified in the [official ISO 639-3 code table](https://iso639-3.sil.org/code_tables/639/data).
- Language-pair metadata is not provided for evaluation recordings. Systems must determine which languages are present and submit their best language prediction for every token.
- Split clearly mixed-script forms into language-bearing scoring units. For example, `准备ing` becomes `准/cmn`, `备/cmn`, and `ing/eng`.
- Do not include recording-level or token-level timestamps.

{% include amb-scoring-note.html %}

## Package validation

The published JSON Schema checks each line's prediction object. The submission validator will additionally require that:

- `predictions.jsonl` contains exactly one object for every expected blind-test WAV;
- every prediction contains all three required task outputs;
- there are no missing or extra utterances;
- `audio` and `utterance_id` agree with the blind manifest;
- every language label is a permitted lowercase ISO 639-3 code;
- participant files contain no `amb` tokens; and
- speaker-cluster identifiers are used consistently across files.

Submissions that fail structural, schema, coverage, or task-completeness validation are rejected and receive no score. A missing or malformed `predictions.jsonl`, missing task outputs, malformed JSON lines, schema violations, duplicate or unknown utterance IDs, invalid language labels, and participant-produced `amb` labels are validation failures. The organizers do not insert default predictions or assign a substitute zero score.

A structurally valid prediction that is scientifically wrong is scored normally: incorrect speaker clusters, token languages, switch points, and transcript units reduce the corresponding metrics. The organizers plan to provide an automated validator so teams can check structure, filenames, coverage, and language labels before upload.

## Submission attempts and official entries

- Each team receives five submission attempts per computational category during evaluation.
- An invalid upload is rejected but still consumes one attempt.
- The best eligible submission from each team is retained as that team's single official result in the applicable category.
- A team may enter separate complete systems in the CPU, GPU, and API categories.
- Every category entry must provide all three required task outputs and its own efficiency report.

## Result visibility

During evaluation, participants can view only their own results; other teams' results remain hidden. After evaluation closes, the organizers publish preliminary rankings using anonymous team IDs. A team may choose to associate its name and affiliation with its ID for the final public results.

## Participation requirements

{% include training-data-policy.html %}

Systems must operate automatically. Participants must disclose pretrained models, services, and other resources and provide enough information to support reproducibility checks. Selected submissions may be asked for additional implementation materials.

Participants seeking inclusion on a CPU, GPU, or API accuracy-efficiency leaderboard must also submit a complete self-reported inference-cost record. CPU reports support the calculation of physical core-hours per audio hour; GPU reports support GPU-hours per audio hour; API reports apply the provider's published list price to reported evaluation usage and support USD per audio hour. Hybrid systems report CPU, GPU, and API workload shares totaling 100% and enter the category with the largest share. Their measured dominant-category resource use is divided by that share to obtain the adjusted ranking value. Training and fine-tuning costs are reported separately from evaluation-time inference costs.

<p><a class="button" href="{{ '/assets/templates/mosaic-efficiency-report-template.yml' | relative_url }}" download="mosaic-efficiency-report-template.yml">Download the YAML report template <span aria-hidden="true">↓</span></a></p>

The platform procedure and audit process remain in preparation. The reporting template is available as a versioned draft and may receive field-level refinements before evaluation opens.
