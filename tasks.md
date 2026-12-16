---
title: Challenge Tasks
permalink: /tasks/
---

Every participating system must complete speaker clustering, token-level language identification, and speech recognition at the same time. Partial-task entries are not eligible for an official accuracy or category ranking. All three outputs are represented together in one JSON file per sentence-level WAV.

<div class="task-detail-grid">
  <section class="task-detail">
    <span class="tag">Task 1</span>
    <h3>Speaker clustering</h3>
    <p><strong>Question:</strong> Which recordings belong to the same speaker?</p>
    <p>Systems will associate sentence-level recordings with consistent predicted speaker identities, including when a speaker changes language.</p>
  </section>
  <section class="task-detail">
    <span class="tag">Task 2</span>
    <h3>Language identification</h3>
    <p><strong>Question:</strong> Which language is each lexical unit in?</p>
    <p>Systems will assign language labels at a fine-grained level so that within-sentence language use and switch points can be studied.</p>
  </section>
  <section class="task-detail">
    <span class="tag">Task 3</span>
    <h3>Speech recognition</h3>
    <p><strong>Question:</strong> What was said?</p>
    <p>Systems will produce text for multilingual and code-switched speech under consistent normalization and scoring conventions.</p>
  </section>
</div>

## Computational efficiency

Computational cost is an additional evaluation dimension for the complete processing pipeline. CPU, GPU, and API systems use separate participant-reported efficiency measures and separate category rankings; they are not compared directly for efficiency. Hybrid systems enter the category representing their largest reported workload share and use the adjusted dominant-resource measure defined in the Evaluation Plan.

See the [Submission Guidelines]({{ '/submission/' | relative_url }}) for the shared utterance structure and token-label rules, and [Dataset Download]({{ '/datasets/' | relative_url }}) for release-package information.
