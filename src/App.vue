<template>
  <a class="skip" href="#work">Skip to work</a>
  <HeroSection :data="data.hero" :name="data.name" :nav="data.nav" :projects="data.work.projects" />
  <main>
    <WorkSection :data="data.work" />
    <AboutSection :data="data.about" />
    <WritingSection :data="data.writing" />
  </main>
  <ContactSection :data="data.contact" />
</template>

<script setup lang="ts">
import raw from './data/portfolio.json';
import type { PortfolioData } from './types';
import HeroSection from './sections/HeroSection.vue';
import WorkSection from './sections/WorkSection.vue';
import AboutSection from './sections/AboutSection.vue';
import WritingSection from './sections/WritingSection.vue';
import ContactSection from './sections/ContactSection.vue';

const data = raw as unknown as PortfolioData;
</script>
