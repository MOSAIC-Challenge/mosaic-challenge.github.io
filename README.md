# MOSAIC Challenge — Interspeech 2027 website

Official website source for **MOSAIC Challenge: Mixed-language Open Speech - Accuracy, Inclusion and Cost**, pre-selected as an Interspeech 2027 challenge.

The site is built with Jekyll for GitHub Pages. Scientific content is written in Markdown, while frequently updated information is stored in YAML under `_data/`.

## Local preview

Requirements: Ruby, Bundler, and the GitHub Pages gem.

```bash
bundle install
bundle exec jekyll serve --livereload
```

Open <http://127.0.0.1:4000/>.

If you only need to review content, most pages can be edited without running Jekyll. GitHub Pages will build the site after deployment is enabled by a repository administrator.

## Common updates

| Update | File |
| --- | --- |
| Challenge status, contact, and external links | `_data/challenge.yml` |
| Navigation | `_data/navigation.yml` |
| Announcements | `_data/announcements.yml` |
| Timeline | `_data/dates.yml` |
| Organizer profiles | `_data/organizers.yml` |
| Public utterance JSON contract | `schema.json` |
| Logo master and PNG exports | `assets/brand/mosaic-logo.svg` and `assets/brand/mosaic-logo.png` |
| Colors and layout | `assets/css/main.css` |
| Homepage | `index.html` |

Dates currently reflect the working schedule in the challenge proposal and are labeled preliminary. Replace `status: tentative` with `status: confirmed` only after organizer approval.

## Content policy

- Describe MOSAIC as **pre-selected** for Interspeech 2027 until final programme inclusion is confirmed.
- Do not publish unconfirmed dataset totals, scoring formulas, evaluation rules, registration links, or baseline results.
- Do not add confidential correspondence, prospective participant lists, reviewer lists, or private evaluation materials.
- Keep participant-facing content concise and link to a dedicated page for technical detail.

## Deployment

The repository is intentionally kept private during development. Do not change repository visibility, enable GitHub Pages, or push changes without explicit organizer approval.

When publication is approved, configure GitHub Pages to deploy from the repository's default branch. The site is designed for the root URL `https://mosaic-challenge.github.io/`.

## Accessibility checks

Before merging a visual change:

1. Test keyboard navigation and visible focus states.
2. Check the mobile menu at 375-430 px widths.
3. Confirm text and interactive controls meet WCAG AA contrast.
4. Check tables at narrow widths.
5. Verify all internal links and meaningful image alternatives.
