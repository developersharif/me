<template>
  <footer id="contact" aria-labelledby="contact-title">
    <h2 id="contact-title" class="section__title">{{ data.heading }}</h2>
    <p class="line">{{ data.line }}</p>
    <p class="email"><a :href="`mailto:${data.email}`">{{ data.email }}</a></p>
    <ul>
      <li v-if="data.cv"><a :href="asset(data.cv)" target="_blank">CV</a></li>
      <li v-for="l in data.links" :key="l.href">
        <a :href="l.href" target="_blank" rel="noopener noreferrer">{{ l.label }}</a>
      </li>
    </ul>
  </footer>
</template>

<script setup lang="ts">
import type { PortfolioData } from '../types';
import { asset } from '../assets';

defineProps<{ data: PortfolioData['contact'] }>();
</script>

<style scoped>
footer {
  margin-top: var(--section);
  padding: clamp(64px, 9vw, 136px) var(--gutter) 40px;
  background: var(--green);
  color: #fff;
}
.section__title { max-width: 16ch; margin-bottom: 24px; }
.line { max-width: 52ch; font-size: var(--text-l); line-height: 1.4; }
.email { margin-top: 40px; font-size: clamp(1.3rem, 0.8rem + 2.2vw, 2.75rem); letter-spacing: -0.02em; }
a:hover { color: #fff; }
a:focus-visible { outline-color: #fff; }
ul { display: flex; flex-wrap: wrap; gap: 8px 28px; margin-top: clamp(64px, 8vw, 120px); }
</style>
