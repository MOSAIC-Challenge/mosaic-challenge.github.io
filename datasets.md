---
title: Dataset Download
lead: "A multilingual and code-switched speech collection with aligned speaker, token-language, and transcription annotations."
permalink: /datasets/
---

**Release status:** {{ site.data.dataset.status }}. {{ site.data.dataset.status_note }} See [Important Dates]({{ '/dates/' | relative_url }}) for the release schedule.

## Dataset overview

The prepared collection brings together sentence-level multilingual and code-switched speech in the common MOSAIC WAV/JSON format. Each WAV contains one sentence-level, single-speaker recording. Constituent source-level composition is intentionally not published on the challenge website. The aggregate statistics below describe the collection before the final train/test split.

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

Detected code-switching reflects the current token-language annotations: an utterance is counted when both languages declared for the recording occur among its concrete token labels. Under this definition, 76,310 utterances (13.40%) contain detected within-utterance code-switching. Of these, 70,345 utterances (12.35% of the full collection) contain at least one adjacent, directly scoreable switch point. These aggregate figures will be superseded by frozen, split-specific statistics when the release packages are published.

## Train/test split

**Target:** {{ site.data.dataset.split.target }}.

{{ site.data.dataset.split.note }}

{% if site.data.dataset.split.rules %}
<ul>
  {% for rule in site.data.dataset.split.rules %}
  <li>{{ rule }}</li>
  {% endfor %}
</ul>
{% endif %}

MOSAIC provides two public components: **training data** and **blind evaluation audio**. The training data include WAV audio and reference JSON annotations. The evaluation release includes WAV audio and a manifest, but no reference JSON or development split. Participants submit same-stem prediction JSON files for the evaluation recordings.

### Language-independent release design

MOSAIC is intended to encourage multilingual systems that operate independently of a predefined language pair. The public packages therefore will not be divided into language-pair directories, and the evaluation manifest will not identify a language pair for each recording.

Training JSON files will provide the available reference transcript and token-level language annotations. Evaluation recordings will use opaque utterance identifiers and will be distributed without reference annotations or pair metadata. Participating systems must determine the languages present and produce the required speaker-clustering, token-language, and transcription outputs without being told which languages to expect.

The organizers will retain private language metadata for stratified split construction, dataset auditing, diagnostic analysis, and scoring. It will not be supplied as an input feature to participating systems.

### Code-switching coverage

The blind evaluation set will be intentionally enriched for within-utterance code-switching. Evaluation-speaker selection will favor speakers with reliable code-switched recordings and diverse switch points while retaining their non-code-switched recordings. This produces a demanding code-switching evaluation without restricting the test set to code-switched speech.

### Split construction procedure

1. **Create leakage groups.** Join all material connected by speaker, source recording, session, duplicate or near-duplicate audio, or derived segments. A complete group can enter only one partition.
2. **Reserve zero-shot material.** Keep all internally identified English–Japanese and English–Swahili groups out of the MOSAIC-provided training data.
3. **Select evaluation speakers.** Allocate approximately 15 hours of speaker-disjoint English–French material and, for other eligible data, normally assign about 20% of speakers to evaluation. Adjust the proportion when needed to retain at least 10 evaluation speakers, 100 utterances, and two recordings per evaluation speaker within each internally audited combination.
4. **Increase code-switching coverage.** Prefer evaluation groups with reliable within-utterance switching, diverse switch points, coverage of both languages, and varied recording conditions. Keep all eligible recordings from a selected evaluation speaker rather than selecting only that speaker's code-switched utterances.
5. **Audit and freeze.** Check speaker and source leakage, duration, utterance and speaker counts, code-switching and switch-point coverage, reference ambiguity, and recording-condition diversity. Publish the split under a versioned release while retaining the detailed assignment and language metadata in the organizers' internal manifest.

## Release components

MOSAIC will provide the following two public release components:

| Component | Audio | Reference JSON | Intended use |
| --- | --- | --- | --- |
| Training data | Included | Included | System training and local experimentation. |
| Evaluation audio | Included | Withheld | Predictions submitted for private scoring. |

Each release will be accompanied by a manifest identifying its version, component, utterance IDs, and audio basenames. The training package will include the corresponding reference JSON files. The organizers will retain the evaluation reference JSON files and language metadata privately.

## Release metadata

The frozen release summary will report aggregate statistics for every public split, including:

- number of utterances and speakers;
- total audio duration;
- download size and archive format;
- audio encoding and sampling format;
- annotation coverage;
- applicable license and attribution information; and
- known limitations or exclusions.

Split-specific values, archive sizes, and checksums will be added after the release is frozen and the published packages have been measured.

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
