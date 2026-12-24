<template>
  <section id="work" class="section" aria-labelledby="work-title">
    <h2 id="work-title" class="section__title">{{ data.heading }}</h2>

    <div class="grid">
      <article v-for="(p, i) in data.projects" :id="p.id" :key="p.id" :class="{ wide: i % 3 === 0 }">
        <ProjectShot
          class="grid__shot"
          :project="p"
          :sizes="i % 3 === 0 ? '(min-width: 760px) 80vw, 90vw' : '(min-width: 760px) 42vw, 90vw'"
        />
        <div class="grid__text">
          <h3>{{ p.title }}</h3>
          <div>
            <p>{{ p.desc }}</p>
            <p class="soft">Built with {{ p.tech.join(', ') }}</p>
            <p v-if="p.link || p.repo" class="grid__links">
              <a v-if="p.link" :href="p.link" target="_blank" rel="noopener noreferrer">Visit {{ host(p.link) }}</a>
              <a v-if="p.repo" :href="p.repo" target="_blank" rel="noopener noreferrer">
                Source on GitHub<span class="vh"> for {{ p.title }}</span>
              </a>
            </p>
          </div>
        </div>
      </article>
    </div>

    <h3 class="sub more__title">{{ data.moreTitle }}</h3>
    <ul class="more">
      <li v-for="m in data.more" :key="m.title">
        <a v-if="m.link" :href="m.link" target="_blank" rel="noopener noreferrer">{{ m.title }}</a>
        <span v-else>{{ m.title }}</span>
        <p class="soft">{{ m.desc }}</p>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import type { PortfolioData } from '../types';
import ProjectShot from '../components/ProjectShot.vue';

defineProps<{ data: PortfolioData['work'] }>();

const host = (url: string) => new URL(url).hostname.replace(/^www\./, '');
</script>

<style scoped>
.grid {
  display: grid;
  gap: clamp(56px, 6vw, 96px) var(--gap);
}
article { min-width: 0; scroll-margin-top: 24px; }
.grid__shot { aspect-ratio: 4 / 3; }
.grid__text { display: grid; gap: 6px; padding-top: 20px; }
h3 { font-size: var(--text-l); line-height: 1.25; }
.grid__text p { max-width: 56ch; }
.grid__text p + p { margin-top: 6px; }
.grid__links { display: flex; flex-wrap: wrap; gap: 4px 24px; }

@media (min-width: 760px) {
  .grid { grid-template-columns: 1fr 1fr; }
  .wide { grid-column: 1 / -1; }
  .wide .grid__shot { aspect-ratio: 2 / 1; max-height: 86vh; width: 100%; }
  .wide .grid__text { grid-template-columns: 1fr 1fr; column-gap: var(--gap); }
}

.more__title { margin-top: clamp(72px, 8vw, 120px); }
.more { display: grid; gap: 28px var(--gap); }
.more p { max-width: 40ch; }
@media (min-width: 640px) { .more { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1000px) { .more { grid-template-columns: repeat(3, 1fr); } }

.vh {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
</style>
