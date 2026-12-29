---
title: FAQ
permalink: /faq/
---

## Can a team compete in multiple computational categories?

Yes. Teams may compete in multiple categories—{{ site.data.participation.categories }}—with up to **{{ site.data.participation.submissions_per_category }} submissions per category**. Invalid submissions also count toward this limit. Each submitted system must complete all three challenge tasks.

## Can we add or update team members after registration?

Yes, provided your primary contact remains the same. Please contact the organizers with any changes.

Conference paper authorship follows [Interspeech's author instructions]({{ site.data.participation.author_instructions }}), including the rule that author lists cannot be changed after the paper submission deadline. Updating your MOSAIC team does not update a conference paper's author list.

## Can individuals and independent research teams participate?

Yes. Individuals and independent research teams are welcome in MOSAIC; institutional affiliation is not required for challenge participation. Independent participants follow the same [challenge submission guidelines]({{ '/submission/' | relative_url }}) as other teams.

Interspeech's published author policies do not specify an institutional-affiliation requirement. Independent authors should accurately indicate their affiliation status and follow the same [conference submission requirements]({{ site.data.participation.conference_policy }}) as other authors.

## Where can we find the dataset and evaluation instructions?

The official dataset is available on [Hugging Face]({{ site.data.dataset.repository }}). MOSAIC provides annotated training data and blind evaluation audio, without a separate development split.

See [Dataset]({{ '/datasets/' | relative_url }}) for download and release information, [Evaluation]({{ '/evaluation/' | relative_url }}) for scoring rules, and [Submit]({{ '/submission/' | relative_url }}) for packaging instructions and the Codabench link.

## What are the key deadlines?

{% for item in site.data.dates %}{% if item.iso == '2027-02-01' or item.iso == '2027-02-02' or item.iso == '2027-02-09' %}
- **{{ item.date }}:** {{ item.milestone }}.
{% endif %}{% endfor %}

See [Important Dates]({{ '/dates/' | relative_url }}) for the complete challenge schedule.

## Can we submit a system description paper to Interspeech 2027?

Yes. We encourage participants to submit a paper describing their system and findings, selecting MOSAIC as the relevant challenge during submission.

Challenges accept **regular papers only: up to {{ site.data.participation.paper_content_pages }} pages of content, plus {{ site.data.participation.paper_additional_pages }} pages for references, acknowledgements, and Generative AI Use Disclosure**. Long papers are not permitted for challenges. Follow the [official author instructions]({{ site.data.participation.author_instructions }}) for formatting and submission requirements.

All papers undergo the conference's standard independent review process. Challenge participation does not guarantee paper acceptance. See the [official challenge guidance]({{ site.data.participation.conference_challenges }}) for details.

## Does MOSAIC offer prizes or other recognition?

MOSAIC does not offer challenge prizes. Our focus is on comparative evaluation, sharing research findings, and contributing to the Interspeech research community.

Accepted papers may be considered for applicable [ISCA awards]({{ site.data.participation.awards }}), subject to eligibility and selection rules, including the Best Student Paper Award and, in subsequent years, the Most Influential Paper Award. The latter is a retrospective award based on long-term impact, not an award for new papers at the same conference.

## Who can we contact with questions?

Please contact {% for person in site.data.challenge.contact.people %}{% unless forloop.first %} or {% endunless %}[{{ person.name }}](mailto:{{ person.email }}){% endfor %}. We are happy to help.
