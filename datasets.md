---
title: Dataset Format
kicker: Resources
lead: "MOSAIC uses paired sentence-level WAV and JSON files with a shared structure for reference data and participant predictions."
permalink: /datasets/
---

## File organization

Every utterance consists of a same-stem audio and metadata pair. The planned merged release groups utterances by their declared language pair:

```text
final_dataset/
├── eng-cmn/
│   ├── utt_k7m4q2x5n6pv3d6f.wav
│   └── utt_k7m4q2x5n6pv3d6f.json
└── eng-jpn/
    ├── utt_b6n2q5t4v7m3x5kc.wav
    └── utt_b6n2q5t4v7m3x5kc.json
```

Each WAV contains one sentence spoken by one speaker. Recording-level and token-level timestamps are not used.

The final eligible corpora, language-pair coverage, splits, licenses, and download instructions are still being finalized. Preliminary corpus totals are intentionally omitted until the merged release passes filtering, licensing, and validation checks.

## Training and test releases

Training and development releases will include WAV files and their reference JSON files. For the blind test split, participating teams will receive all test WAV files and a release manifest containing the identifiers and declared language pair needed to construct predictions. The organizers will retain the test reference JSON files privately.

Teams must return exactly one same-stem, schema-compatible JSON file for every test WAV. The submitted JSON files will be matched by `utterance_id` and compared with the organizers' private references. Test audio is therefore the system input; submitted JSON is the system output.

## Utterance JSON

The same minimal JSON structure is used for ground-truth files and participant predictions:

```json
{
  "utterance_id": "utt_k7m4q2x5n6pv3d6f",
  "audio": "utt_k7m4q2x5n6pv3d6f.wav",
  "speaker_id": "spk_r6c3w5y2h7n4tqmp",
  "language_pair": ["eng", "cmn"],
  "text": "...",
  "tokens": [
    {"token": "hello", "language": "eng"},
    {"token": "你", "language": "cmn"}
  ]
}
```

| Field | Description |
| --- | --- |
| `utterance_id` | Identifier shared by the WAV and JSON stems. |
| `audio` | WAV basename only. Its stem must equal `utterance_id`. |
| `speaker_id` | One speaker or predicted speaker cluster for the entire recording. The same ID must be reused consistently across files. |
| `language_pair` | An unordered pair of lowercase ISO 639-3 language codes. |
| `text` | Human-readable transcript. |
| `tokens` | Ordered lexical scoring units. This array, rather than punctuation in `text`, is authoritative for scoring. |

[Download the current JSON Schema]({{ '/schema.json' | relative_url }})

## Token rules

- Include lexical scoring units only.
- Omit punctuation, laughter, noise, silence, fillers, partial-word markers, and annotation tags.
- Label each participant token with one concrete ISO 639-3 language from the declared pair.
- Participant submissions may not use `amb`, `mul`, `und`, or `zxx`.
- Ground-truth references may use `amb` only when `accepted_languages` explicitly lists both acceptable languages from the declared pair.
- Clearly mixed-script forms are split into language-bearing scoring units. For example, `准备ing` becomes `准/cmn`, `备/cmn`, and `ing/eng`.

Reference-only `amb` means that the spoken token is present but its language identity cannot be resolved reliably between the two languages declared for that file. It is not a third language label. Participants must make their best concrete guess and submit one of the two declared language codes; they must not submit `amb`. When the aligned reference token is `amb`, either language in that reference token's `accepted_languages` list is treated as correct for language identification.

An `amb` reference token remains a lexical speech-recognition unit, but it neither creates nor bridges a switch point.

## Language-pair folders and identifiers

Language-pair folder names are canonical and unordered. English is listed first when present; otherwise, the two ISO 639-3 codes are sorted alphabetically. An utterance remains in its corpus language-pair folder even when that particular sentence is monolingual.

Public utterance and reference-speaker identifiers will be opaque. Source identifiers and anonymization mappings will remain in restricted internal records and will not be distributed in participant packages.

## Validation

The JSON Schema checks the common per-file structure. Package-level validators will additionally check that:

- every expected WAV has exactly one JSON file;
- WAV, JSON, and utterance stems agree;
- every language label belongs to the declared pair;
- the pair agrees with the directory and release manifest;
- speaker identifiers are used consistently; and
- the submission has no missing or extra test utterances.

The schema describes structure only. Release manifests will separately identify the package version, split, and whether files are references or participant predictions.
