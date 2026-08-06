<script setup lang="ts">
import { computed, nextTick, onMounted, watch } from 'vue'
import { renderMarkdown } from '../lib/markdown'

const { source } = defineProps<{ source: string }>()
const html = computed(() => renderMarkdown(source))

function secureExternalLinks() {
  nextTick(() => {
    document.querySelectorAll<HTMLAnchorElement>('.prose a[href^="http"]').forEach((link) => {
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
    })
  })
}

onMounted(secureExternalLinks)
watch(html, secureExternalLinks)
</script>

<template>
  <div class="prose" v-html="html" />
</template>
