<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import DetailTableOfContents from '../components/DetailTableOfContents.vue'
import EntryNotFound from '../components/EntryNotFound.vue'
import MarkdownContent from '../components/MarkdownContent.vue'
import RouteBackCommand from '../components/RouteBackCommand.vue'
import { findEntry, formatDate } from '../lib/content'
import { extractMarkdownHeadings } from '../lib/markdown'

const route = useRoute()
const entry = computed(() => findEntry('note', String(route.params.slug)))
const headings = computed(() => entry.value ? extractMarkdownHeadings(entry.value.body) : [])
const isTocRegionHovered = ref(false)

watchEffect(() => {
  if (entry.value) document.title = `${entry.value.title} · 笔记`
})
</script>

<template>
  <EntryNotFound v-if="!entry" type="笔记" />
  <main v-else class="note-detail min-h-[calc(100vh-250px)]">
    <DetailTableOfContents v-if="entry.toc !== false" :headings="headings" :active="isTocRegionHovered" />
    <header class="mx-auto w-[min(820px,calc(100vw-48px))] pb-32px pt-92px lt-tablet:w-[calc(100vw-80px)] lt-tablet:pb-26px lt-tablet:pt-62px" @mouseenter="isTocRegionHovered = true" @mouseleave="isTocRegionHovered = false">
      <p class="work-detail__title m-0 max-w-720px font-serif text-[clamp(28px,4vw,34px)] font-500 leading-[1.25] tracking-[-0.05em] lt-tablet:mb-14px lt-tablet:text-[clamp(26px,8vw,34px)]" role="heading" aria-level="1">{{ entry.title }}</p>
      <time class="work-detail__date block font-sans text-13px leading-[1.4] tracking-[0.08em] text-ink-soft" :datetime="entry.date">{{ formatDate(entry.date) }}</time>
    </header>
    <article class="mx-auto w-[min(820px,calc(100vw-48px))] pb-104px pt-40px lt-tablet:w-[calc(100vw-80px)] lt-tablet:pb-96px lt-tablet:pt-38px" @mouseenter="isTocRegionHovered = true" @mouseleave="isTocRegionHovered = false">
      <MarkdownContent :source="entry.body" />
    </article>
    <RouteBackCommand />
  </main>
</template>
