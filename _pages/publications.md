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

{% bibliography %}

</div>
