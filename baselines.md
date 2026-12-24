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

For the Whisper baseline, we used the WeSpeaker ResNet34 model in **pyannote.audio** to extract one speaker embedding per recording. We then grouped the recordings by speaker using average-linkage clustering with cosine distance. Astra reused these speaker assignments, which is why the two speaker scores match.

- **{{ results.whisper.name }}** uses Whisper medium to transcribe each recording, then assigns a language to each token using fastText and writing-system rules.
- **{{ results.astra.name }}** transcribes the original WAV audio and labels each token’s language in a single step. The prompt provides no language names, candidate codes or language pairs.

## Compute and API costs

**{{ results.whisper.name }}** used **{{ results.whisper.gpu_hours }} GPU-hours** ({{ results.whisper.gpu_hours_per_audio_hour }} GPU-hours per audio hour) for transcription and speaker embedding extraction. The cluster allocated **{{ results.whisper.cpu_core_hours }} CPU core-hours** across GPU support, language identification and speaker clustering.

**{{ results.astra.name }}** took about **{{ results.astra.active_time }}** of active processing. Recorded API usage cost an estimated **{{ results.astra.estimated_api_cost }}** ({{ results.astra.cost_per_audio_hour }} per audio hour) at list prices. This excludes the shared speaker processing. The client used no additional local GPU. Partial monitoring captured about {{ results.astra.client_cpu_hours_lower_bound }} CPU-hours on the client, a lower bound. The API did not report provider-side CPU or GPU hours.

<details class="evaluation-details">
  <summary>How we accounted for shared speaker processing</summary>
  <div>
    <p>The Whisper totals include {{ results.whisper.clustering_core_hours }} CPU core-hours for clustering. Whisper and WeSpeaker ran in the same GPU jobs, so we cannot isolate GPU time for speaker embeddings. We counted the shared work once, under Whisper.</p>
    <p>These figures describe the two runs before any <a href="{{ '/evaluation/' | relative_url }}#hybrid-systems">hybrid workload adjustment</a>.</p>
  </div>
</details>
