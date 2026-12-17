---
layout: homepage
---

<style>
.section-nav {
  margin: 0.1rem 0 1.45rem 0;
  font-size: 0.92rem;
  line-height: 1.6;
  color: #777;
}
.section-nav a {
  color: inherit;
  text-decoration: none;
}
.section-nav a:hover {
  color: #b22222;
}
.section-nav .sep {
  margin: 0 0.38rem;
  color: #bbb;
}
</style>

<nav class="section-nav" aria-label="Section navigation">
  <a href="#about-me">About</a><span class="sep">·</span>
  <a href="#research">Research</a><span class="sep">·</span>
  <a href="#recent-updates">Updates</a><span class="sep">·</span>
  <a href="#selected-publications">Publications</a><span class="sep">·</span>
  <a href="#professional-services">Service</a>
</nav>

## About Me

I am a Postdoctoral Researcher at the **National University of Defense Technology (NUDT)**. I received my Ph.D. in Computer Science from NUDT under the supervision of [Prof. Dongsheng Li (李东升)](https://scholar.google.com/citations?user=_WrK108AAAAJ&hl=en).

I work on **graph learning**, with current interests in **open-world graph learning**, **Graph + LLM**, and **AI for Science**. Before that, I spent quite some time on **graph similarity computation**.

I am always happy to chat about research ideas — polished or half-baked. If you are interested in collaborating, just drop me an email.

**Prospective students:** If you are interested in working with me, send me your **CV** and a few lines about what you would like to work on.

## Research

My research interests include:

- Open-World Graph Learning
- Graph + LLM
- Graph Similarity
- AI for Science
- AI Security

## Recent Updates

- **[Oct. 2026]** We released **GSCBench**, a benchmark for evaluating the generalization of neural graph edit distance models across graph collections. [[Paper](https://arxiv.org/abs/2610.04644)] [[Code](https://github.com/liuzhouyang/GSCBench)] [[Data](https://huggingface.co/datasets/ush3r/GSCbench)]
- **[Sep. 2026]** **FlexST**, our work on multi-domain pre-training for universal traffic forecasting, was accepted to **IEEE ICDM 2026**. [[Paper](https://arxiv.org/abs/2609.13878)] [[Code](https://github.com/liuzhouyang/FlexST)]
- **[May 2026]** **GEN**, our work on one-step alignment for flexible graph similarity computation, was published at **IEEE ICDE 2026**. [[Paper](https://arxiv.org/abs/2504.06533)] [[Code](https://github.com/liuzhouyang/GEN)]
- **[Jan. 2026]** I joined **NUDT** as a Postdoctoral Researcher.

{% include_relative _includes/publications.md %}

{% include_relative _includes/services.md %}

<div class="visitor-globe-section" aria-label="Visitor locations">
  <div class="visitor-globe-scale">
    <iframe
      class="visitor-globe-frame"
      src="{{ "/visitor-globe.html" | relative_url }}"
      title="Visitor globe"
      loading="lazy"
      scrolling="no"
      referrerpolicy="no-referrer"
    ></iframe>
  </div>
</div>
