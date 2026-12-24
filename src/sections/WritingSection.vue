<template>
  <section id="writing" class="section" aria-labelledby="writing-title">
    <h2 id="writing-title" class="section__title">{{ data.heading }}</h2>
    <ul>
      <li v-for="p in posts" :key="p.link">
        <a :href="p.link" target="_blank" rel="noopener noreferrer">{{ p.title }}</a>
        <time class="soft" :datetime="p.date">{{ formatDate(p.date) }}</time>
      </li>
    </ul>
    <p class="all"><a :href="data.medium" target="_blank" rel="noopener noreferrer">Read more on Medium</a></p>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { PortfolioData, Post } from '../types';

const props = defineProps<{ data: PortfolioData['writing'] }>();

// Start from the posts saved in portfolio.json, then swap in the live feed if it loads.
const posts = ref<Post[]>(props.data.posts);

const formatDate = (d: string) =>
  new Date(d + 'T00:00:00').toLocaleDateString('en', { year: 'numeric', month: 'short' });

onMounted(async () => {
  try {
    const handle = '@' + new URL(props.data.medium).hostname.split('.')[0];
    const feed = encodeURIComponent('https://medium.com/feed/' + handle);
    const res = await fetch('https://api.rss2json.com/v1/api.json?rss_url=' + feed);
    const json = (await res.json()) as { items?: { title: string; pubDate: string; link: string }[] };
    if (!json.items?.length) return;
    posts.value = json.items.slice(0, props.data.posts.length).map((i) => ({
      title: i.title.replace(/^[^\p{L}\p{N}]+/u, ''),
      date: i.pubDate.slice(0, 10),
      link: i.link.split('?')[0],
    }));
  } catch {
    /* Offline or rate limited: the saved posts stay. */
  }
});
</script>

<style scoped>
li {
  display: flex;
  flex-direction: column;
  padding: 16px 0;
}
li a { max-width: 44ch; font-size: var(--text-l); line-height: 1.3; text-decoration: none; }
li a:hover { text-decoration: underline; text-decoration-thickness: 2px; }
.all { margin-top: 24px; }

@media (min-width: 760px) {
  li { flex-direction: row-reverse; justify-content: flex-end; align-items: baseline; }
  li time { flex: 0 0 140px; }
}
</style>
