<script setup lang="ts">
import ArtBackground from './components/ArtBackground.vue'
import SiteHeader from './components/SiteHeader.vue'
</script>

<template>
  <div class="relative isolate overflow-clip">
    <ArtBackground />
    <div class="relative z-0">
      <SiteHeader />
      <RouterView v-slot="{ Component }">
        <Transition
          name="page"
          mode="out-in"
          appear
          :duration="{ enter: 1400, leave: 180 }"
        >
          <component :is="Component" />
        </Transition>
      </RouterView>
    </div>
  </div>
</template>
