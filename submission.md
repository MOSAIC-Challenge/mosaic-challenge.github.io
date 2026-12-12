---
title: Submission Guidelines
kicker: Participate
lead: "Prepare one schema-compatible JSON prediction for every blind-test WAV and package the complete set for validation and private scoring."
permalink: /submission/
---

{% include placeholder.html title="Submission platform in preparation" text="The official platform, archive filename, validation utility, and final computational-cost reporting template will be published before evaluation begins. The submission-attempt and result-visibility rules below are confirmed." link="/dates/" %}

## Overview

Participating teams will receive all blind-test WAV files and a release manifest, but not the reference JSON files. Teams must submit exactly one same-stem JSON prediction for every test WAV. Predictions are matched to the organizers' private references by `utterance_id` after structural and package-level validation.

Each prediction must contain all three required outputs: a speaker-cluster assignment, token-level language labels, and the speech transcript. Teams cannot select a subset of tasks, and partial-task submissions are not eligible for an official ranking.

No audio files should be returned with a submission. The final archive structure and platform-specific packaging instructions will be added here when the submission platform is confirmed.

## Required prediction files

For a test file named `utt_k7m4q2x5n6pv3d6f.wav`, the submission must contain `utt_k7m4q2x5n6pv3d6f.json` in the corresponding language-pair directory:

```text
submission/
├── eng-cmn/
│   ├── utt_k7m4q2x5n6pv3d6f.json
│   └── utt_h3p7v2m9q4w6n8kd.json
└── eng-jpn/
    └── utt_b6n2q5t4v7m3x5kc.json
```

The participant JSON uses the same minimal structure as the reference:

```json
{
  "utterance_id": "utt_k7m4q2x5n6pv3d6f",
  "audio": "utt_k7m4q2x5n6pv3d6f.wav",
  "speaker_id": "cluster_0042",
  "language_pair": ["eng", "cmn"],
  "text": "...",
  "tokens": [
    {"token": "hello", "language": "eng"},
    {"token": "你", "language": "cmn"}
  ]
}
```

| Field | Submission requirement |
| --- | --- |
| `utterance_id` | Copy the identifier supplied for the test WAV. It must equal the WAV and JSON stems. |
| `audio` | Copy the WAV basename, including `.wav`. Do not include a path. |
| `speaker_id` | Supply one predicted speaker-cluster ID for the recording and reuse it consistently for recordings assigned to the same speaker. |
| `language_pair` | Copy the two lowercase ISO 639-3 codes declared in the release manifest. |
| `text` | Supply the system's human-readable transcript. |
| `tokens` | Supply the ordered lexical scoring units and a concrete language label for every token. This array is authoritative for scoring. |

[Download the current JSON Schema]({{ '/schema.json' | relative_url }})

## Token and language requirements

- Include lexical scoring units only.
- Omit punctuation, laughter, noise, silence, fillers, partial-word markers, and annotation tags.
- Use one concrete lowercase ISO 639-3 language code from the file's declared pair for every participant token.
- If a token's language is difficult to determine, submit the system's best guess from the two declared languages.
- Split clearly mixed-script forms into language-bearing scoring units. For example, `准备ing` becomes `准/cmn`, `备/cmn`, and `ing/eng`.
- Do not include recording-level or token-level timestamps.

Private references may use `amb` when a spoken token's language identity cannot be resolved reliably between the two declared languages. For such an aligned reference token, either language listed in its `accepted_languages` field is correct. `amb` is reference-only and is never a valid participant output.

## Package validation

The published JSON Schema checks the common per-file structure. The submission validator will additionally require that:

- every expected test WAV has exactly one prediction JSON;
- every prediction contains all three required task outputs;
- there are no missing or extra utterances;
- WAV, JSON, and `utterance_id` stems agree;
- every language label belongs to the declared pair;
- each pair agrees with the directory and release manifest;
- participant files contain no `amb` tokens; and
- speaker-cluster identifiers are used consistently across files.

Submissions that fail structural, schema, coverage, or task-completeness validation are rejected and receive no score. Missing prediction files, missing task outputs, malformed JSON, schema violations, duplicate or unknown utterance IDs, invalid language labels, and participant-produced `amb` labels are validation failures. The organizers do not insert default predictions or assign a substitute zero score.

A structurally valid prediction that is scientifically wrong is scored normally: incorrect speaker clusters, token languages, switch points, and transcript units reduce the corresponding metrics. The organizers plan to provide an automated validator so teams can check structure, filenames, coverage, and language labels before upload.

## Submission attempts and official entries

- Each team receives five submission attempts per computational category during blind evaluation.
- An invalid upload is rejected but still consumes one attempt.
- The best eligible submission from each team is retained as that team's single official result in the applicable category.
- A team may enter separate complete systems in the CPU, GPU, and API categories.
- Every category entry must provide all three required task outputs and its own efficiency report.

## Result visibility

During blind evaluation, participants can view only their own results; other teams' results remain hidden. After evaluation closes, the organizers publish preliminary rankings using anonymous team IDs. A team may choose to associate its name and affiliation with its ID for the final public results.

## Participation requirements

Systems must operate automatically. Participants will be required to disclose external data, pretrained models, services, and other resources, and to provide enough information to support reproducibility checks. Selected submissions may be asked for additional implementation materials.

Participants seeking inclusion on a CPU, GPU, or API accuracy-efficiency leaderboard must also submit a complete self-reported inference-cost record. CPU reports support the calculation of physical core-hours per audio hour; GPU reports support GPU-hours per audio hour; API reports apply the provider's published list price to reported evaluation usage and support USD per audio hour. Hybrid systems disclose both local resource use and external API charges, but their category placement remains undecided. Training and fine-tuning costs are reported separately from evaluation-time inference costs.

<p><a class="button" href="{{ '/assets/templates/mosaic-efficiency-report-template.yml' | relative_url }}" download="mosaic-efficiency-report-template.yml">Download the YAML report template <span aria-hidden="true">↓</span></a></p>

The platform procedure, hybrid accounting, and audit process remain in preparation. The reporting template is available as a versioned draft and may receive field-level refinements before evaluation opens.
