# MOSAIC Challenge — Interspeech 2027 website

Official website source for **MOSAIC Challenge: Mixed-language Open Speech - Accuracy, Inclusion and Cost**, an Interspeech 2027 Challenge.

The site is built with Jekyll for GitHub Pages. Scientific content is written in Markdown, while frequently updated information is stored in YAML under `_data/`.

- Live site: <https://mosaic-challenge.github.io/>
- Public repository: <https://github.com/MOSAIC-Challenge/mosaic-challenge.github.io>

## Local preview

Requirements: Ruby, Bundler, and the GitHub Pages gem.

```bash
bundle install
bundle exec jekyll serve --livereload
```

Open <http://127.0.0.1:4000/>.

If you only need to review content, most pages can be edited without running Jekyll. GitHub Pages automatically builds and deploys changes pushed to the default branch.

## Common updates

| Update | File |
| --- | --- |
| Challenge status, contact, and external links | `_data/challenge.yml` |
| Navigation | `_data/navigation.yml` |
| Announcements | `_data/announcements.yml` |
| Timeline | `_data/dates.yml` |
| Dataset status and aggregate metrics | `_data/dataset.yml` |
| Organizer profiles | `_data/organizers.yml` |
| Public utterance JSON contract | `schema.json` |
| Efficiency-report template | `assets/templates/mosaic-efficiency-report-template.yml` |
| Logo master and PNG exports | `assets/brand/mosaic-logo.svg` and `assets/brand/mosaic-logo.png` |
| Colors and layout | `assets/css/main.css` |
| Homepage | `index.html` |

Dates currently reflect the working schedule in the challenge proposal and are labeled preliminary. Replace `status: tentative` with `status: confirmed` only after organizer approval.

## Content policy

- Describe MOSAIC as an **Interspeech 2027 Challenge**.
- Do not imply that challenge-paper submissions bypass the conference's regular independent review process.
- Do not publish unconfirmed dataset totals, scoring formulas, evaluation rules, or baseline results.
- Do not add confidential correspondence, prospective participant lists, reviewer lists, or private evaluation materials.
- Keep participant-facing content concise and link to a dedicated page for technical detail.

## Deployment

The repository is public and GitHub Pages deploys the site from the default branch. Changes intended for publication should be reviewed, committed, and pushed to `main`. Verify the resulting deployment at <https://mosaic-challenge.github.io/>.

Do not change repository visibility, Pages settings, or the publication workflow without organizer approval.

## Accessibility checks

Before merging a visual change:

1. Test keyboard navigation and visible focus states.
2. Check the mobile menu at 375-430 px widths.
3. Confirm text and interactive controls meet WCAG AA contrast.
4. Check tables at narrow widths.
5. Verify all internal links and meaningful image alternatives.
