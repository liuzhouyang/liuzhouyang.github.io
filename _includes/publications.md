## Selected Publications

<small class="pub-all-link">
<a href="https://dblp.org/pid/332/8613" target="_blank" rel="noopener" data-goatcounter-click="publications-full-dblp">Full publication list on DBLP</a>
</small>

<style>
.pub-list {
  margin-top: 0.9rem;
}
.pub-item {
  display: grid;
  grid-template-columns: minmax(0, 248px) minmax(0, 1fr);
  gap: 28px;
  align-items: center;
  margin: 0;
  padding: 26px 0;
  border-top: 1px solid rgba(127, 127, 127, 0.20);
}
.pub-item:last-child {
  border-bottom: 1px solid rgba(127, 127, 127, 0.20);
}
.pub-teaser {
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.pub-teaser > a {
  display: block;
  width: 100%;
}
.pub-teaser img {
  display: block;
  width: 100%;
  height: auto;
  max-height: 178px;
  margin: 0 auto;
  object-fit: contain;
  border-radius: 3px;
}
.pub-body {
  min-width: 0;
}
.pub-title {
  margin: 0 0 0.48rem;
  font-size: 1.03rem;
  font-weight: 600;
  line-height: 1.45;
}
.pub-title a {
  color: inherit;
  text-decoration: none;
}
.pub-title a:hover {
  color: #b22222;
}
.pub-authors {
  margin: 0 0 0.38rem;
  line-height: 1.58;
  opacity: 0.84;
}
.pub-authors strong {
  opacity: 1;
}
.pub-venue {
  margin: 0 0 0.55rem;
  line-height: 1.45;
  font-size: 0.94em;
  font-weight: 600;
  opacity: 0.78;
}
.pub-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.42rem 0.95rem;
  align-items: baseline;
  font-size: 0.88em;
}
.pub-links a,
.pub-links .inline-copy {
  color: inherit;
  opacity: 0.76;
  text-decoration: none;
  border-bottom: 1px solid rgba(127, 127, 127, 0.32);
}
.pub-links a:hover,
.pub-links .inline-copy:hover {
  color: #b22222;
  opacity: 1;
  border-bottom-color: currentColor;
}
@media (max-width: 760px) {
  .pub-item {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    padding: 23px 0 25px;
  }
  .pub-teaser {
    width: min(100%, 360px);
    margin: 0 auto;
  }
  .pub-teaser img {
    max-height: 220px;
  }
}
</style>

<div class="pub-list">
{% for item in site.data.publications %}
<div class="pub-item">
  {% if item.image %}
  <div class="pub-teaser">
    {% if item.pdf %}<a href="{{ item.pdf }}" target="_blank" rel="noopener" data-goatcounter-click="paper-{{ item.short_title | slugify }}">{% endif %}
      <img src="{{ item.image | relative_url }}" alt="Teaser for {{ item.title | escape }}" loading="lazy">
    {% if item.pdf %}</a>{% endif %}
  </div>
  {% endif %}

  <div class="pub-body">
    <div class="pub-title">
      {% if item.pdf %}
        <a href="{{ item.pdf }}" target="_blank" rel="noopener" data-goatcounter-click="paper-{{ item.short_title | slugify }}">{{ item.title }}</a>
      {% else %}
        {{ item.title }}
      {% endif %}
    </div>

    <div class="pub-authors">{{ item.authors }}</div>

    <div class="pub-venue">
      <em>{{ item.conference_short }}</em>{% if item.year %}, {{ item.year }}{% endif %}
    </div>

    <div class="pub-links">
      {% if item.pdf %}<a href="{{ item.pdf }}" target="_blank" rel="noopener" data-goatcounter-click="paper-{{ item.short_title | slugify }}">Paper</a>{% endif %}
      {% if item.code %}<a href="{{ item.code }}" target="_blank" rel="noopener" data-goatcounter-click="code-{{ item.short_title | slugify }}">Code</a>{% endif %}
      {% if item.dblp %}<a href="{{ item.dblp }}" target="_blank" rel="noopener" data-goatcounter-click="dblp-{{ item.short_title | slugify }}">DBLP</a>{% endif %}
      {% if item.bibtex %}<a href="{{ item.bibtex }}" target="_blank" rel="noopener" data-goatcounter-click="bibtex-{{ item.short_title | slugify }}">BibTeX</a>{% endif %}
      {% if item.copy_bibtex %}
      <button
        type="button"
        class="inline-copy copy-bibtex"
        data-bibtex-id="bibtex-{{ item.short_title | slugify }}"
        data-goatcounter-click="copy-bibtex-{{ item.short_title | slugify }}">Copy BibTeX</button>
      <script type="text/plain" id="bibtex-{{ item.short_title | slugify }}">{{ item.copy_bibtex }}</script>
      {% endif %}
    </div>
  </div>
</div>
{% endfor %}
</div>
