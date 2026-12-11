---
title: Submission Guidelines
kicker: Participate
lead: "The participant output structure is confirmed; platform instructions and the complete participation rules are still being finalized."
permalink: /submission/
---

{% include placeholder.html title="Submission platform in preparation" text="The official platform, upload packaging, submission limits, and computational cost reporting instructions will be published before evaluation begins." link="/dates/" %}

## Prediction files

Each test WAV requires one same-stem participant JSON. The JSON contains:

- the utterance ID and WAV basename;
- one predicted speaker ID, reused consistently across recordings assigned to the same speaker;
- the declared language pair;
- a display transcript; and
- ordered lexical scoring tokens with concrete token-language labels.

Participant tokens must use a lowercase ISO 639-3 language code from the declared pair. If the language is difficult to determine, the participant must still submit its best guess from those two languages. Participant predictions may not use `amb`, `mul`, `und`, or `zxx`. No recording-level or token-level timestamps are required.

The organizers will compare these files with private reference JSON files. A reference-only `amb` label indicates that either language declared for the file is acceptable for that token; it is never a valid participant output.

See [Dataset Format]({{ '/datasets/' | relative_url }}) for examples and the [current JSON Schema]({{ '/schema.json' | relative_url }}).

## Participation principles

Systems must operate automatically and provide exactly one prediction for every required test utterance. Participants will be required to disclose external resources and provide sufficient information to support reproducibility checks. Selected submissions may be asked to provide additional implementation materials.

The complete rules, cost-report format, submission limits, and audit procedure remain in preparation.
