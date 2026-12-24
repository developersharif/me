<template>
  <section id="about" class="section" aria-labelledby="about-title">
    <h2 id="about-title" class="section__title">{{ data.heading }}</h2>
    <div class="about">
      <div class="about__main">
        <!-- Story copy is authored in portfolio.json and may contain links. -->
        <p v-for="(s, i) in data.story" :key="i" class="about__story" v-html="s"></p>

        <h3 class="sub">{{ data.skillsTitle }}</h3>
        <dl>
          <div v-for="s in data.skills" :key="s.label">
            <dt class="soft">{{ s.label }}</dt>
            <dd>{{ s.items.join(', ') }}</dd>
          </div>
        </dl>

        <h3 class="sub">{{ data.jobsTitle }}</h3>
        <dl>
          <div v-for="j in data.jobs" :key="j.org">
            <dt class="soft">{{ j.period }}</dt>
            <dd>
              {{ j.title }},
              <a v-if="j.link" :href="j.link" target="_blank" rel="noopener noreferrer">{{ j.org }}</a>
              <template v-else>{{ j.org }}</template>
            </dd>
          </div>
        </dl>
      </div>

      <figure>
        <img
          :src="workSrc(data.photo.slug, 800)"
          :width="data.photo.w"
          :height="data.photo.h"
          :alt="data.photo.alt"
          loading="lazy"
        />
        <figcaption class="soft">{{ data.photo.caption }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { PortfolioData } from '../types';
import { workSrc } from '../assets';

defineProps<{ data: PortfolioData['about'] }>();
</script>

<style scoped>
.about { display: grid; gap: 56px var(--gap); }
.about__main { max-width: 760px; }
.about__story { font-size: var(--text-l); line-height: 1.42; }
.about__story + .about__story { margin-top: 1em; }
.sub { margin-top: 64px; }

dl { display: grid; gap: 14px; }
dl > div { display: grid; gap: 0 24px; }

figure { max-width: 340px; }
figure img { width: 100%; height: auto; border: 1px solid var(--line); border-radius: 6px; }
figcaption { margin-top: 12px; }

@media (min-width: 640px) {
  dl > div { grid-template-columns: 200px 1fr; }
}
@media (min-width: 960px) {
  .about { grid-template-columns: minmax(0, 1fr) minmax(260px, 340px); justify-content: space-between; }
}
</style>
