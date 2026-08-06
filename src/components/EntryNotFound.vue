<script setup lang="ts">
defineProps<{ type: '作品' | '笔记' }>()
</script>

<template>
  <main class="mx-auto min-h-650px w-[min(1180px,calc(100vw-80px))] pt-120px lt-tablet:w-[calc(100vw-40px)]">
    <p class="m-0 font-latin text-11px leading-[1.4] tracking-[0.16em] text-accent uppercase">404 / {{ type }}</p>
    <h1 class="my-35px mb-35px mt-25px font-serif text-[clamp(72px,11vw,150px)] font-500 leading-[0.95] tracking-[-0.075em]">这一页还没有<br />被写下来。</h1>
    <p class="text-ink-soft">链接可能已经改变，或者内容仍在草稿里。</p>
    <RouterLink class="mt-38px inline-flex gap-45px border-b border-ink pb-8px" :to="type === '作品' ? '/works' : '/notes'">返回{{ type }}目录 <span class="text-accent">→</span></RouterLink>
  </main>
</template>
