---
layout: single
title: "Research"
permalink: /old/research/
author_profile: true
redirect_from:
  - /research/
---
{% include research-collections.html %}

You can also find my articles on [my Google Scholar profile]({{ site.author.googlescholar }}).

{% assign research_sections = 'Journal Articles|Working Papers' | split: '|' %}
{% for section in research_sections %}
<h2>{{ section }}</h2>
{% if forloop.first %}{% assign papers = journal %}{% else %}{% assign papers = working %}{% endif %}
{% for paper in papers %}
<div class="research-entry">
  <h3><a href="{{ paper.url | relative_url }}">{{ paper.title | escape }}</a></h3>
  {% assign meta = paper.listing_meta | default: paper.authors | default: paper.outlet %}
  {% if meta %}<div class="research-entry__meta">{{ meta | markdownify }}</div>{% endif %}
  {% if paper.listing_citation %}<div class="research-entry__citation">{{ paper.listing_citation | prepend: '*Suggested citation:* ' | markdownify }}</div>{% endif %}
  {% if paper.link %}<p><a href="{{ paper.link | escape }}" class="btn">{{ paper.link_label | default: 'Direct link' | escape }}</a></p>{% endif %}
</div>
{% endfor %}
{% endfor %}

<h2>Work in Progress</h2>
{% for project in progress %}
<h3>{{ project.title | escape }}</h3>
{% if project.authors %}<p>{{ project.authors | escape }}</p>{% endif %}
{% endfor %}

<h2>Conference and Workshop Presentations</h2>
{% for talk in conferences %}
{% assign paper = publications | where: 'slug', talk.publication | first %}
<div class="research-entry">
  <h3>{% if talk.publication and paper %}<a href="{{ paper.url | relative_url }}">{{ talk.title | escape }}</a>{% else %}{{ talk.title | escape }}{% endif %}</h3>
  <p class="research-entry__meta">Presented at {% if talk.event_url %}<a href="{{ talk.event_url | escape }}">{{ talk.event | escape }}</a>{% else %}{{ talk.event | escape }}{% endif %}, {{ talk.location | escape }}.</p>
</div>
{% endfor %}
