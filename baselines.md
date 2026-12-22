---
title: Baseline Systems
description: "Compare the MOSAIC organizers’ Whisper and GPT-6.3 Astra baselines for speaker clustering, language identification and speech recognition."
permalink: /baselines/
---

{% assign results = site.data.baselines %}
{% assign dataset = site.data.dataset %}
The organizers evaluated both systems on all **{{ dataset.blind.utterances }} recordings** ({{ dataset.blind.hours }} hours) in the [MOSAIC {{ dataset.version }} blind test set]({{ '/datasets/' | relative_url }}). The language-balanced scores are preliminary until verified with the official scorer.

<div class="table-wrap">
  <table class="baseline-scores" aria-label="Language-balanced scores on the MOSAIC {{ dataset.version }} blind test set">
    <thead>
      <tr>
        <th scope="col">Metric</th>
        <th scope="col">{{ results.whisper.name }}</th>
        <th scope="col">{{ results.astra.name }}</th>
      </tr>
    </thead>
    <tbody>
      {% for metric in results.metrics %}
      <tr>
        <th scope="row">{{ metric.name }}</th>
        <td>{{ metric.whisper }}</td>
        <td>{{ metric.astra }}</td>
      </tr>
      {% endfor %}
    </tbody>
    <tfoot>
      <tr>
        <th scope="row">Overall accuracy</th>
        <td>{{ results.whisper.overall }}</td>
        <td>{{ results.astra.overall }}</td>
      </tr>
    </tfoot>
  </table>
</div>

Language identification averages token language F1 and switch-point F1. [Overall accuracy]({{ '/evaluation/' | relative_url }}#accuracy-components) gives equal weight to speaker clustering, language identification and speech recognition.

## How the systems differ

The organizers used average-linkage clustering on WeSpeaker ResNet34 embeddings. Both systems use the same clusters, so their speaker scores match.

- **{{ results.whisper.name }}** uses Whisper medium to transcribe each recording, then assigns a language to each token using fastText and writing-system rules.
- **{{ results.astra.name }}** transcribes the original WAV audio and labels each token’s language in a single step. The prompt provides no language names, candidate codes or language pairs.

The Astra run took about **{{ results.astra.active_time }}** of active processing. The estimated API cost was **{{ results.astra.estimated_api_cost }}** ({{ results.astra.cost_per_audio_hour }} per audio hour). This estimate covers recorded API usage and excludes the shared speaker clustering.
