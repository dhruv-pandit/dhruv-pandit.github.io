---
layout: archive
title: "Talks and presentations"
permalink: /old/talks/
author_profile: true
redirect_from:
  - /talks/
---
{% assign conferences = site.data.talks | sort: 'date' | reverse %}
{% for talk in conferences %}
<h2 class="talk-entry__event">{{ talk.event | escape }}</h2>
<p class="talk-entry__title"><em>{{ talk.title | escape }}</em></p>
<div class="talk-entry__tags">
  <span>{{ talk.type | escape }}</span>
  <span>{{ talk.date | date: '%B %Y' }}</span>
  <span>{{ talk.location | escape }}</span>
</div>
{% if talk.presentation %}<p><a href="{{ talk.presentation | relative_url }}" target="_blank" rel="noopener noreferrer">View presentation PDF</a></p>{% endif %}
{% endfor %}
