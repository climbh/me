<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import alignLeft from '@iconify-icons/lucide/align-left'
import type { MarkdownHeading } from '../lib/markdown'

const { headings, active = false } = defineProps<{
  headings: MarkdownHeading[]
  active?: boolean
}>()

const isOpen = ref(false)
const isVisible = computed(() => active || isOpen.value)

function closeWhenFocusLeaves(event: FocusEvent) {
  const nextTarget = event.relatedTarget
  if (!(nextTarget instanceof Node) || !event.currentTarget || !(event.currentTarget as HTMLElement).contains(nextTarget)) {
    isOpen.value = false
  }
}

function jumpToHeading(id: string) {
  isOpen.value = false
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.history.replaceState(null, '', `#${encodeURIComponent(id)}`)
}
</script>

<template>
  <div
    class="detail-toc fixed left-44px top-88px z-20 w-32px lt-tablet:left-24px lt-tablet:top-70px xl:left-0 xl:h-[calc(100vh-88px)] xl:w-[calc((100vw-820px)/2-16px)] xl:px-12px xl:pb-32px xl:pl-44px"
    :data-open="isVisible"
    @mouseenter="isOpen = true"
    @mouseleave="isOpen = false"
    @focusin="isOpen = true"
    @focusout="closeWhenFocusLeaves"
  >
    <button
      class="detail-toc__trigger grid h-32px w-32px cursor-pointer place-items-center border-0 bg-transparent p-0 text-ink-soft transition duration-180 [&_svg]:h-28px [&_svg]:w-28px hover:translate-x-2px hover:text-ink focus-visible:translate-x-2px focus-visible:text-ink"
      type="button"
      aria-label="文章目录"
      :aria-expanded="isVisible"
      aria-controls="detail-toc-menu"
      @click="isOpen = !isOpen"
    >
      <Icon :icon="alignLeft" aria-hidden="true" />
    </button>

    <nav
      id="detail-toc-menu"
      class="absolute left-0 top-40px w-[min(250px,calc(100vw-88px))] bg-paper px-18px pb-18px pt-16px transition duration-180 lt-tablet:top-32px lt-tablet:w-[min(280px,calc(100vw-48px))] xl:static xl:mt-22px xl:max-h-[calc(100vh-150px)] xl:w-full xl:overflow-y-auto xl:bg-transparent xl:pb-28px xl:pl-0 xl:pr-4px xl:pt-0"
      :class="isVisible ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-7px opacity-0'"
      aria-label="文章目录"
    >
      <ol v-if="headings.length" class="m-0 grid list-none gap-7px p-0">
        <li v-for="heading in headings" :key="heading.id" :style="{ paddingLeft: `${Math.max(heading.level - 2, 0) * 12}px` }">
          <a class="inline py-2px font-sans text-15px leading-[1.6] text-ink-soft underline decoration-line decoration-1 underline-offset-4 transition-colors duration-160 hover:text-ink hover:decoration-line-strong focus-visible:text-ink focus-visible:decoration-line-strong" :href="`#${heading.id}`" @click.prevent="jumpToHeading(heading.id)">{{ heading.text }}</a>
        </li>
      </ol>
      <p v-else class="m-0 text-12px text-ink-soft">暂无目录</p>
    </nav>
  </div>
</template>
