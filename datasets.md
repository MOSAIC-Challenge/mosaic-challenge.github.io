---
title: Dataset Download
lead: "A multilingual and code-switched speech collection with aligned speaker, token-language, and transcription annotations."
permalink: /datasets/
---

**Release status:** {{ site.data.dataset.status }}. {{ site.data.dataset.status_note }}

<p><a class="button" href="{{ site.data.dataset.repository }}">Open the MOSAIC v2 dataset <span aria-hidden="true">↗</span></a></p>

## Release components

MOSAIC provides two public components: **training data** and **blind evaluation audio**. There is no separate development-data release.

| Component | Audio | Reference JSON | Intended use |
| --- | --- | --- | --- |
| Training data | Included | Included | System training and local experimentation. |
| Blind evaluation audio | Included | Withheld | Predictions submitted for private scoring. |

Each v2 archive contains a UTF-8 `manifest.jsonl` identifying its utterance IDs and relative audio filenames. The training package includes corresponding reference JSON files. Blind-test references and language-pair metadata are withheld for private scoring.

## Version 2 summary

| Split | Utterances | Hours | Speaker IDs | Code-switched utterances |
| --- | ---: | ---: | ---: | ---: |
| Training | {{ site.data.dataset.training.utterances }} | {{ site.data.dataset.training.hours }} | {{ site.data.dataset.training.speakers }} | {{ site.data.dataset.training.code_switched }} |
| Blind test | {{ site.data.dataset.blind.utterances }} | {{ site.data.dataset.blind.hours }} | {{ site.data.dataset.blind.speakers }} | {{ site.data.dataset.blind.code_switched }} |
| Total | {{ site.data.dataset.total.utterances }} | {{ site.data.dataset.total.hours }} | {{ site.data.dataset.total.speakers }} | {{ site.data.dataset.total.code_switched }} |

The collection covers 29 language pairs. Nine appear in the blind test, including two reserved for zero-shot evaluation. A code-switched utterance contains at least one change between adjacent tokens with different, unambiguous language labels; an ambiguous token breaks adjacency. The split keeps known speaker IDs and source recordings together. Some source corpora assign speaker IDs locally, so the reported counts do not establish unique identities across every recording in the collection.

All {{ site.data.dataset.blind.utterances }} blind-test utterances are scored for language identification and transcription. Speaker clustering is scored on 50,632 utterances; 53 zero-shot utterances are excluded from speaker scoring because each is the only recording for its speaker.

## Download and verification

The archives are publicly downloadable without signing in:

- [Training archive (`train.zip`, {{ site.data.dataset.training.archive_size }})]({{ site.data.dataset.training_archive }})
- [Blind-test archive (`blind.zip`, {{ site.data.dataset.blind.archive_size }})]({{ site.data.dataset.blind_archive }})
- [SHA-256 checksums]({{ site.data.dataset.checksums }})

Use both archives from **{{ site.data.dataset.version }}**. Earlier training splits include audio used in the v2 blind test, so mixing versions can invalidate evaluation results. The two archives total {{ site.data.dataset.total_size }} before extraction.

With the [Hugging Face CLI](https://huggingface.co/docs/huggingface_hub/guides/cli) installed, run these commands in a new directory:

```bash
hf download MOSAIC-Challenge/MOSAIC-2027-v2 train.zip blind.zip SHA256SUMS --repo-type dataset --local-dir .
shasum -a 256 -c SHA256SUMS
```

After both checksums pass, extract the archives into separate directories with a ZIP64-compatible tool:

```bash
python -m zipfile -e train.zip train
python -m zipfile -e blind.zip blind
```

| Archive | SHA-256 |
| --- | --- |
| `train.zip` | `{{ site.data.dataset.training.sha256 }}` |
| `blind.zip` | `{{ site.data.dataset.blind.sha256 }}` |

## Package format

Both packages use opaque utterance identifiers and are not grouped by language pair. Each extracted directory contains `manifest.jsonl`, with one object per utterance mapping `utterance_id` to the relative WAV filename in `audio`.

The training archive contains same-stem WAV and annotation JSON files. The blind archive contains WAV files only; reference JSON files and language-pair metadata are withheld.

```text
train/
├── manifest.jsonl
├── utt_k7m4q2x5n6pv3d6f.wav
├── utt_k7m4q2x5n6pv3d6f.json
└── ...

blind/
├── manifest.jsonl
├── utt_h3p7v2m9q4w6n8kd.wav
└── ...
```

| File | Training package | Blind-test package |
| --- | --- | --- |
| `manifest.jsonl` | ID and relative audio filename | ID and relative audio filename |
| WAV audio | Included | Included |
| Reference JSON | Included | Withheld |

### Training reference example

A training reference uses the common per-utterance structure:

```json
{
  "utterance_id": "utt_k7m4q2x5n6pv3d6f",
  "audio": "utt_k7m4q2x5n6pv3d6f.wav",
  "speaker_id": "speaker_0042",
  "text": "hello你",
  "tokens": [
    {"t": "hello", "lang": "eng"},
    {"t": "你", "lang": "cmn"}
  ]
}
```

The v2 training annotations use `t` and `lang` inside the `tokens` array. The reference `speaker_id` is reused across recordings from the same speaker. Participant predictions instead use the schema keys `token` and `language`, as documented in the Submission Guidelines.

{% include amb-scoring-note.html %}

For evaluation, teams submit one UTF-8 file named `predictions.jsonl` containing one complete prediction object per blind-test utterance. Separate prediction files per recording are not accepted. Every line returns all three required outputs: a speaker-cluster assignment, token-level language labels, and a transcript. See the [Submission Guidelines]({{ '/submission/' | relative_url }}) for the exact fields, packaging rules, and validation requirements. The machine-readable [JSON Schema]({{ '/schema.json' | relative_url }}) defines each prediction object.

## Licensing and responsible use

{% include training-data-policy.html %}

Access to the files does not grant redistribution rights. Source-specific terms apply. Public utterance and reference-speaker identifiers are opaque. Source identifiers and anonymization mappings remain in restricted internal records and are not distributed.

## Citation

If you use the MOSAIC dataset, please cite the versioned dataset release below. Once the MOSAIC dataset or challenge paper becomes available, please cite that paper in addition to this dataset release. Citing MOSAIC does not replace citations required by constituent source corpora.

```bibtex
{% raw %}
@misc{mosaic_challenge_2026_dataset,
  author       = {Hongchen Wu and Yixin Gu and Xiangbo Zhang and Xiaoxu Ma and Zirong Li},
  title        = {{MOSAIC-2027-v2}: Multilingual and Code-Switched
                  Speech for the MOSAIC Interspeech 2027 Challenge},
  year         = {2026},
  publisher    = {Hugging Face},
  version      = {2},
  url          = {https://huggingface.co/datasets/MOSAIC-Challenge/MOSAIC-2027-v2}
}
{% endraw %}
```
