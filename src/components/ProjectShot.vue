<template>
  <div class="shot" :style="{ background: project.color }">
    <img
      v-if="project.image"
      :src="workSrc(project.image.slug, 1600)"
      :srcset="`${workSrc(project.image.slug, 800)} 800w, ${workSrc(project.image.slug, 1600)} 1600w`"
      :sizes="sizes"
      :width="project.image.w"
      :height="project.image.h"
      :alt="project.image.alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
    />
    <pre v-else tabindex="0" :aria-label="`${project.title} terminal output`">{{ project.terminal?.join('\n') }}</pre>
  </div>
</template>

<script setup lang="ts">
import type { Project } from '../types';
import { workSrc } from '../assets';

defineProps<{ project: Project; sizes: string; eager?: boolean }>();
</script>

<style scoped>
.shot {
  display: grid;
  place-items: center;
  overflow: hidden;
  padding: clamp(20px, 7%, 72px);
}

img {
  width: auto;
  height: auto;
  max-height: 100%;
  min-height: 0;
  border-radius: 6px;
}

pre {
  max-width: 100%;
  margin: 0;
  padding: clamp(18px, 2.4vw, 36px);
  overflow-x: auto;
  border-radius: 6px;
  background: var(--ink);
  color: #fff;
  font: clamp(0.75rem, 0.6rem + 0.5vw, 1rem) / 1.8 ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
}
</style>
