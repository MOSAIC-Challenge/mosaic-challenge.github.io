---
title: Dataset Download
kicker: Resources
lead: "A multilingual and code-switched speech collection with aligned speaker, token-language, and transcription annotations."
permalink: /datasets/
---

{% include placeholder.html title="Dataset release in preparation" text=site.data.dataset.status_note %}

## Current candidate pool

The current pool brings together sentence-level multilingual and code-switched speech in the common MOSAIC WAV/JSON format. Constituent source-level composition is intentionally not published at this stage. The aggregate statistics below have been validated against the current internal build reports.

<div class="table-wrap">
  <table>
    <thead>
      <tr><th scope="col">Metric</th><th scope="col">Current dataset</th></tr>
    </thead>
    <tbody>
      {% for metric in site.data.dataset.metrics %}
      <tr><td>{{ metric.label }}</td><td>{{ metric.value }}</td></tr>
      {% endfor %}
    </tbody>
  </table>
</div>

Detected code-switching reflects the current token-language annotations. All figures remain provisional until the remaining planned data are integrated and the bilingual evaluation audit is complete.

## Planned train/test split

**Target:** {{ site.data.dataset.split.target }}.

{{ site.data.dataset.split.note }}

Training data will include audio and reference JSON annotations. Blind-test audio will be released without its private reference JSON; participants will submit predictions in the same schema-compatible format for scoring.

## Release components

MOSAIC plans separate packages for the following splits:

| Split | Audio | Reference JSON | Intended use |
| --- | --- | --- | --- |
| Training | Included | Included | System training and local development. |
| Blind test | Included | Withheld | Final predictions submitted for private scoring. |

Each release will be accompanied by a manifest identifying its version, split, utterance IDs, audio basenames, and declared language pairs. The training package will include the corresponding reference JSON files. The organizers will retain the blind-test reference JSON files privately.

## Final composition and package size

The final dataset summary will report, for every split and language pair:

- number of utterances and speakers;
- total audio duration;
- download size and archive format;
- audio encoding and sampling format;
- annotation coverage;
- source and license information; and
- known limitations or exclusions.

The current aggregate table is a progress snapshot. Split-specific values, archive sizes, and checksums will be added only after the release is frozen and the published packages have been measured.

## Download and verification

For each released package, this page will provide the official download location, version, file size, and checksum. Access or registration requirements, download instructions, and any required agreement will be stated beside the corresponding link.

After downloading, participants should verify the checksum before extracting the archive and retain the release manifest with the data. Updates that change any evaluated file will receive a new version identifier and an accompanying change notice.

## Package format

Release packages will group utterances by their declared language pair. Each training utterance will have a same-stem WAV and reference JSON file. The blind-test package will contain the WAV files and release manifest, but its reference JSON files will remain private.

An illustrative release layout is shown below. Final archive names will be published with the frozen release.

```text
mosaic-training/
├── manifest.json
├── eng-cmn/
│   ├── utt_k7m4q2x5n6pv3d6f.wav
│   └── utt_k7m4q2x5n6pv3d6f.json
└── eng-jpn/
    ├── utt_b6n2q5t4v7m3x5kc.wav
    └── utt_b6n2q5t4v7m3x5kc.json

mosaic-blind-test/
├── manifest.json
├── eng-cmn/
│   └── utt_h3p7v2m9q4w6n8kd.wav
└── eng-jpn/
    └── utt_t4m7q2v6k9n3x5bc.wav
```

| File | Training package | Blind-test package |
| --- | --- | --- |
| WAV audio | Included | Included |
| Reference JSON | Included | Withheld |
| Release manifest | Included | Included |

### Training reference example

A training reference uses the common per-utterance structure:

```json
{
  "utterance_id": "utt_k7m4q2x5n6pv3d6f",
  "audio": "utt_k7m4q2x5n6pv3d6f.wav",
  "speaker_id": "speaker_0042",
  "language_pair": ["eng", "cmn"],
  "text": "hello 你",
  "tokens": [
    {"token": "hello", "language": "eng"},
    {"token": "你", "language": "cmn"}
  ]
}
```

The `tokens` array contains the ordered lexical scoring units and is authoritative for scoring. The reference `speaker_id` is reusable across recordings from the same speaker. Reference annotations may also represent a genuinely unresolved token using the schema's reference-only ambiguity fields.

For the blind test, teams will create one same-stem prediction JSON for every supplied WAV and return all three required outputs: a speaker-cluster assignment, token-level language labels, and a transcript. See the [Submission Guidelines]({{ '/submission/' | relative_url }}) for the prediction fields, packaging rules, and validation requirements. The machine-readable [JSON Schema]({{ '/schema.json' | relative_url }}) defines the shared per-utterance structure.

## Licensing and responsible use

The final release notes will identify the applicable licenses, permitted uses, required attribution, and any source-specific restrictions. Public utterance and reference-speaker identifiers will be opaque. Source identifiers and anonymization mappings will remain in restricted internal records and will not be distributed.
