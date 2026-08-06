<script setup lang="ts">
import type { Component } from 'vue'
import type { ArtMode, ArtName } from '../types/art'
import { computed, defineAsyncComponent } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const artComponents: Record<ArtName, Component> = {
  plum: defineAsyncComponent(() => import('./ArtPlum.vue')),
  dots: defineAsyncComponent(() => import('./ArtDots.vue')),
}

const resolvedArt = computed<ArtName | undefined>(() => {
  const mode: ArtMode = route.meta.art ?? 'none'

  if (mode === 'none')
    return undefined

  if (mode === 'random')
    return Math.random() > 0.5 ? 'plum' : 'dots'

  return mode
})

const ArtComponent = computed(() => {
  const art = resolvedArt.value
  return art ? artComponents[art] : undefined
})

const artInstanceKey = computed(() => `${route.fullPath}:${resolvedArt.value ?? 'none'}`)
</script>

<template>
  <component :is="ArtComponent" v-if="ArtComponent" :key="artInstanceKey" />
</template>
