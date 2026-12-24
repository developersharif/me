<template>
  <header class="hero">
    <div class="hero__text">
      <nav aria-label="Main">
        <a class="hero__name" href="#">{{ name }}</a>
        <a v-for="n in nav" :key="n.id" :href="`#${n.id}`">{{ n.label }}</a>
      </nav>

      <div>
        <h1>
          <template v-for="(part, i) in data.statement" :key="i">
            <template v-if="typeof part === 'string'">{{ part }}</template>
            <a
              v-else
              :href="`#${part.project}`"
              :class="{ on: active === part.project }"
              :style="{ '--c': byId[part.project].color }"
              @pointerenter="show($event, part.project)"
              @pointerleave="active = ''"
              @focus="active = part.project"
              @blur="active = ''"
            >{{ part.label || byId[part.project].title }}</a>
          </template>
        </h1>
        <p class="hero__note">{{ data.note }}<a :href="data.company.link" target="_blank" rel="noopener noreferrer">{{ data.company.name }}</a>.</p>
      </div>
    </div>

    <div class="hero__stage">
      <img
        class="hero__photo"
        :src="asset('assets/work/workspace-1600.webp')"
        :srcset="`${asset('assets/work/desk-900.webp')} 900w, ${asset('assets/work/workspace-1600.webp')} 1536w`"
        sizes="(min-width: 960px) 85vw, 100vw"
        :width="data.photo.w"
        :height="data.photo.h"
        :alt="data.photo.alt"
        fetchpriority="high"
      />
      <!-- Decorative repeats of the shots in the Work section, only on the two-column layout. -->
      <div v-if="wide" aria-hidden="true" inert>
        <ProjectShot
          v-for="p in named"
          :key="p.id"
          class="hero__shot"
          :class="{ on: active === p.id }"
          :project="p"
          sizes="45vw"
          eager
        />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { PortfolioData, Project } from '../types';
import { asset } from '../assets';
import ProjectShot from '../components/ProjectShot.vue';

const props = defineProps<{
  data: PortfolioData['hero'];
  name: string;
  nav: PortfolioData['nav'];
  projects: Project[];
}>();

const byId = Object.fromEntries(props.projects.map((p) => [p.id, p]));
const named = props.data.statement.flatMap((s) => (typeof s === 'string' ? [] : [byId[s.project]]));

const active = ref('');
const wide = ref(false);

function show(e: PointerEvent, id: string) {
  if (e.pointerType !== 'touch') active.value = id;
}

onMounted(() => {
  const mq = window.matchMedia('(min-width: 960px)');
  const sync = () => (wide.value = mq.matches);
  mq.addEventListener('change', sync);
  sync();
});
</script>

<style scoped>
.hero__text {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 56px;
  padding: 24px var(--gutter) 40px;
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 4px clamp(14px, 2vw, 28px);
}
nav a { padding: 6px 0; text-decoration: none; }
nav a:hover { text-decoration: underline; }
.hero__name { margin-right: auto; font-weight: 700; }

h1 {
  font-size: clamp(1.75rem, 1.1rem + 2.1vw, 3.25rem);
  line-height: 1.22;
  letter-spacing: -0.025em;
  text-wrap: pretty;
}

h1 a {
  color: inherit;
  text-decoration: none;
  white-space: nowrap;
  /* A marker stroke that fills the word when it is pointed at. */
  background: linear-gradient(var(--c), var(--c)) 0 92% / 100% 0.16em no-repeat;
  transition: background-size 0.3s var(--out);
}
h1 a:hover, h1 a.on { color: inherit; background-size: 100% 88%; }

.hero__note { margin-top: 28px; color: var(--soft); }

.hero__stage { position: relative; overflow: hidden; }
.hero__photo { width: 100%; height: auto; }

.hero__shot {
  position: absolute;
  inset: 0;
  clip-path: inset(0 0 0 100%);
  transition: clip-path 0.45s var(--out);
}
.hero__shot.on { z-index: 1; clip-path: inset(0); }

@media (min-width: 960px) {
  .hero {
    display: grid;
    grid-template-columns: 1fr 1fr;
    /* Grows with the sentence instead of clipping it. */
    min-height: clamp(600px, 100svh, 1100px);
  }
  .hero__text { gap: 32px; }
  h1 { font-size: clamp(1.75rem, min(0.4rem + 2.85vw, 5.3svh), 3.25rem); }
  .hero__photo {
    position: absolute;
    inset: 0;
    height: 100%;
    object-fit: cover;
    object-position: 14% 50%;
  }
}
</style>
