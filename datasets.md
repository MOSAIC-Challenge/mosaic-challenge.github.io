---
title: Dataset Download
lead: "A multilingual and code-switched speech collection with aligned speaker, token-language, and transcription annotations."
permalink: /datasets/
---

**Release status:** {{ site.data.dataset.status }}. {{ site.data.dataset.status_note }} See [Important Dates]({{ '/dates/' | relative_url }}) for the release schedule.

## Dataset overview

The prepared collection brings together sentence-level multilingual and code-switched speech in the common MOSAIC WAV/JSON format. Each WAV contains one sentence-level, single-speaker recording. Constituent source-level composition is intentionally not published on the challenge website. The aggregate statistics below describe the collection before release packaging.

<div class="table-wrap">
  <table>
    <thead>
      <tr><th scope="col">Metric</th><th scope="col">Prepared collection</th></tr>
    </thead>
    <tbody>
      {% for metric in site.data.dataset.metrics %}
      <tr><td>{{ metric.label }}</td><td>{{ metric.value }}</td></tr>
      {% endfor %}
    </tbody>
  </table>
</div>

Detected code-switching reflects the current token-language annotations: an utterance is counted when both languages declared for the recording occur among its concrete token labels. Under this definition, 76,310 utterances (13.40%) contain detected within-utterance code-switching. Of these, 70,345 utterances (12.35% of the full collection) contain at least one adjacent, directly scoreable switch point. These aggregate figures will be superseded by frozen, release-specific statistics when the packages are published.

## Release components

MOSAIC will provide two public components: **training data** and **evaluation audio**. There is no separate development-data release.

| Component | Audio | Reference JSON | Intended use |
| --- | --- | --- | --- |
| Training data | Included | Included | System training and local experimentation. |
| Evaluation audio | Included | Withheld | Predictions submitted for private scoring. |

Each release will be accompanied by a manifest identifying its version, component, utterance IDs, and audio basenames. The training package will include the corresponding reference JSON files. Evaluation references are withheld for private scoring.

## Release metadata

The frozen release summary will report aggregate statistics for every public component, including:

- number of utterances and speakers;
- total audio duration;
- download size and archive format;
- audio encoding and sampling format;
- annotation coverage;
- applicable license and attribution information; and
- known limitations or exclusions.

Release-specific values, archive sizes, and checksums will be added after the packages are frozen and measured.

## Download and verification

For each released package, this page will provide the official download location, version, file size, and checksum. Access or registration requirements, download instructions, and any required agreement will be stated beside the corresponding link.

After downloading, participants should verify the checksum before extracting the archive and retain the release manifest with the data. Updates that change any evaluated file will receive a new version identifier and an accompanying change notice.

## Package format

Release packages will use opaque utterance identifiers and will not group recordings by language pair. Each training utterance will have a same-stem WAV and reference JSON file. The evaluation package will contain the WAV files and release manifest, but its reference JSON files and language metadata will remain private.

An illustrative release layout is shown below. Archive names will be published with the frozen release.

```text
mosaic-training/
├── manifest.json
├── audio/
│   ├── utt_k7m4q2x5n6pv3d6f.wav
│   └── utt_b6n2q5t4v7m3x5kc.wav
└── references/
    ├── utt_k7m4q2x5n6pv3d6f.json
    └── utt_b6n2q5t4v7m3x5kc.json

mosaic-evaluation/
├── manifest.json
└── audio/
    ├── utt_h3p7v2m9q4w6n8kd.wav
    └── utt_t4m7q2v6k9n3x5bc.wav
```

| File | Training package | Evaluation package |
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
  "text": "hello 你",
  "tokens": [
    {"token": "hello", "language": "eng"},
    {"token": "你", "language": "cmn"}
  ]
}
```

The `tokens` array contains the ordered lexical scoring units and is authoritative for scoring. The reference `speaker_id` is reused across recordings from the same speaker.

{% include amb-scoring-note.html %}

For evaluation, teams will create one same-stem prediction JSON for every supplied WAV and return all three required outputs: a speaker-cluster assignment, token-level language labels, and a transcript. See the [Submission Guidelines]({{ '/submission/' | relative_url }}) for the prediction fields, packaging rules, and validation requirements. The machine-readable [JSON Schema]({{ '/schema.json' | relative_url }}) defines the shared per-utterance structure.

## Licensing and responsible use

The final release notes will identify the applicable licenses, permitted uses, required attribution, and any source-specific restrictions. Public utterance and reference-speaker identifiers will be opaque. Source identifiers and anonymization mappings will remain in restricted internal records and will not be distributed.
