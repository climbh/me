<script setup lang="ts">
import { Icon } from '@iconify/vue'
import chevronRight from '@iconify-icons/lucide/chevron-right'
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="route-back-command mx-auto mb-84px mt--32px w-[min(820px,calc(100vw-48px))] lt-tablet:w-[calc(100vw-80px)]">
    <button class="group inline-flex cursor-pointer items-center gap-3px border-0 bg-transparent px-0 py-8px font-mono text-13px leading-[1.4] tracking-[0.04em] text-ink-soft transition duration-180 hover:text-accent" type="button" aria-label="返回上一页" @click="router.back()">
      <Icon class="h-15px w-15px text-ink-soft" :icon="chevronRight" aria-hidden="true" />
      <span class="decoration-1 underline-offset-3 group-hover:underline group-focus-visible:underline">cd..</span>
    </button>
  </div>
</template>
