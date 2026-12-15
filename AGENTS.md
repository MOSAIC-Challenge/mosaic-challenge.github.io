# AGENTS.md

## Project purpose

This repository contains the public-facing website for the MOSAIC 2027 challenge. Favor accuracy, maintainability, accessibility, and restrained academic presentation.

## Source of truth

- Central facts belong in `_data/`; do not duplicate dates, contacts, or status wording across pages.
- General scientific motivation may be adapted from the approved challenge proposal.
- Treat dataset composition, metrics, cost normalization, baselines, registration, and submission procedures as provisional until explicitly confirmed.

## Required wording

- Say that MOSAIC is an **Interspeech 2027 Challenge**.
- Do not imply that challenge-paper submissions bypass the conference's regular independent review process.
- Treat dates in `_data/dates.yml` as confirmed unless the organizers explicitly mark a future revision as tentative.

## Implementation conventions

- Use Jekyll, Liquid, Markdown, HTML, CSS, and minimal vanilla JavaScript.
- Use `relative_url` for internal links.
- Keep pages usable without JavaScript; JavaScript may enhance navigation.
- Reuse layouts and includes rather than duplicating markup.
- Preserve semantic heading order and keyboard operability.
- Avoid third-party frontend frameworks and unnecessary dependencies.
- Do not add unapproved university or conference logos.

## Before handing off

- Run the Jekyll build when dependencies are available.
- Check for broken internal links.
- Inspect desktop and mobile layouts.
- Review `git diff` for accidental private or speculative information.
