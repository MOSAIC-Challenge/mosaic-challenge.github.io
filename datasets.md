---
title: Dataset Download
kicker: Resources
lead: "This page will provide the official MOSAIC training, development, and blind-test packages when the frozen release is ready."
permalink: /datasets/
---

{% include placeholder.html title="Dataset release in preparation" text="The dataset is still undergoing final filtering, licensing review, split construction, and validation. Download links, checksums, frozen composition statistics, and package sizes will be published here when confirmed." %}

## Release components

MOSAIC will publish separate packages for the following splits:

| Split | Audio | Reference JSON | Intended use |
| --- | --- | --- | --- |
| Training | Included | Included | System development and training. |
| Development | Included | Included | Local validation and scorer testing. |
| Blind test | Included | Withheld | Final predictions submitted for private scoring. |

Each release will be accompanied by a manifest identifying its version, split, utterance IDs, audio basenames, and declared language pairs. Training and development packages will include the corresponding reference JSON files. The organizers will retain the blind-test reference JSON files privately.

## Composition and size

The final dataset summary will report, for every split and language pair:

- number of utterances and speakers;
- total audio duration;
- download size and archive format;
- audio encoding and sampling format;
- annotation coverage;
- source and license information; and
- known limitations or exclusions.

These values are deliberately not estimated from the working collection. They will be added only after the release is frozen and the published archives have been measured.

## Download and verification

For each released package, this page will provide the official download location, version, file size, and checksum. Access or registration requirements, download instructions, and any required agreement will be stated beside the corresponding link.

After downloading, participants should verify the checksum before extracting the archive and retain the release manifest with the data. Updates that change any evaluated file will receive a new version identifier and an accompanying change notice.

## Data organization

Release packages will group utterances by their declared language pair. Each training or development utterance will have a same-stem WAV and reference JSON file. The blind-test package will contain the WAV files and manifest but not the private references.

The JSON fields, token conventions, participant output structure, and validation requirements are documented in the [Submission Guidelines]({{ '/submission/' | relative_url }}). The machine-readable [JSON Schema]({{ '/schema.json' | relative_url }}) defines the common per-utterance structure.

## Licensing and responsible use

The final release notes will identify the applicable licenses, permitted uses, required attribution, and any source-specific restrictions. Public utterance and reference-speaker identifiers will be opaque. Source identifiers and anonymization mappings will remain in restricted internal records and will not be distributed.
