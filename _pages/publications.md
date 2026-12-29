---
layout: page
permalink: /publications/
title: publications
description: "publications by categories in reversed chronological order. <strong><span style='color:red'>* equal contribution; # corresponding author.</span></strong>"
nav: true
nav: true
nav_order: 2
scholar:
  sort_by: [year, release_date]
  order: descending
---

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications">
  <section id="preprints" aria-labelledby="preprints-heading">
    <h2 id="preprints-heading">Preprints</h2>
    {% bibliography --query @*[journal^=arXiv] %}
  </section>

  <section id="accepted-publications" aria-labelledby="accepted-publications-heading" class="mt-5">
    <h2 id="accepted-publications-heading">Accepted / Published Papers</h2>
    {% bibliography --query !@*[journal^=arXiv] %}
  </section>
</div>
