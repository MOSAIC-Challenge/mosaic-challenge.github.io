---
title: Leaderboard
lead: "Submit complete MOSAIC systems and follow challenge results through the official Codabench competition."
permalink: /leaderboard/
---

<div class="notice">
  <strong>Platform status:</strong> The Codabench competition and starting kit are available. The evaluation phase opens on 30 December 2026; no results will appear before eligible submissions have been scored.
</div>

<div class="button-row">
  <a class="button" href="{{ site.data.challenge.links.codabench }}">Open the Codabench leaderboard <span aria-hidden="true">↗</span></a>
  <a class="button" href="{{ '/submission/' | relative_url }}">Read the submission guidelines</a>
</div>

## What Codabench provides

Codabench is the official platform for uploading evaluation submissions and viewing MOSAIC results. Its **Files** section provides the starting kit, and **My Submissions** accepts the completed ZIP package when the evaluation phase is active. The **Results** section displays the available rankings and metric columns.

Each upload must contain exactly three files at the root of one ZIP archive:

```text
submission.zip
├── predictions.jsonl
├── efficiency-report.yml
└── efficiency.txt
```

The submission is scored for the three mandatory accuracy tasks and assigned to the applicable CPU, GPU, or API efficiency category. Consult the [Submission Guidelines]({{ '/submission/' | relative_url }}) before uploading; Codabench attempts are limited, and an invalid package consumes an attempt.

## Published results

The main leaderboard orders eligible systems by language-balanced overall accuracy. Separate CPU, GPU, and API leaderboards combine accuracy rank and efficiency rank using the confirmed 75%–25% ranking formula. See the [Evaluation Plan]({{ '/evaluation/' | relative_url }}) for metric definitions, efficiency accounting, and tie handling.

During evaluation, teams can view only their own results. Preliminary public rankings will use anonymous team identifiers. Final public results may associate a team name and affiliation with its identifier when the team chooses to do so.
