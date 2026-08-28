<script setup lang="ts">
import { Icon } from "@iconify/vue";
import moon from "@iconify-icons/lucide/moon";
import sun from "@iconify-icons/lucide/sun";
import AuthorMark from "./AuthorMark.vue";
import { useTheme } from "../composables/useTheme";

const { isDark, toggleTheme } = useTheme();
</script>

<template>
  <header
    class="mx-auto grid h-112px w-[calc(100vw-88px)] grid-cols-[1fr_auto_auto] items-center gap-32px lt-tablet:h-88px lt-tablet:w-[calc(100vw-48px)] lt-tablet:grid-cols-[auto_1fr_auto] lt-tablet:gap-14px"
  >
    <RouterLink
      class="fixed left-44px top-32px z-30 block h-40px w-38px transition-colors duration-180 hover:text-accent lt-tablet:left-24px lt-tablet:top-29px lt-tablet:h-31px lt-tablet:w-29px"
      to="/"
      aria-label="返回首页"
    >
      <AuthorMark class="h-full w-full" />
    </RouterLink>
    <nav
      class="site-navigation col-start-2 flex items-center justify-self-end gap-25px text-13px text-ink-soft tracking-[0.12em] lt-tablet:justify-center lt-tablet:gap-18px lt-tablet:text-12px"
      aria-label="主导航"
    >
      <RouterLink
        class="relative py-12px transition-colors duration-180 after:absolute after:inset-x-0 after:bottom-6px after:h-1px after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-180 hover:text-ink focus-visible:text-ink [&.router-link-exact-active]:after:origin-left [&.router-link-exact-active]:after:scale-x-100"
        to="/notes"
        >笔记</RouterLink
      >
      <RouterLink
        class="relative py-12px transition-colors duration-180 after:absolute after:inset-x-0 after:bottom-6px after:h-1px after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-180 hover:text-ink focus-visible:text-ink [&.router-link-exact-active]:after:origin-left [&.router-link-exact-active]:after:scale-x-100"
        to="/works"
        >作品</RouterLink
      >
      <RouterLink
        class="relative py-12px transition-colors duration-180 after:absolute after:inset-x-0 after:bottom-6px after:h-1px after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-180 hover:text-ink focus-visible:text-ink [&.router-link-exact-active]:after:origin-left [&.router-link-exact-active]:after:scale-x-100"
        to="/photos"
        >照片</RouterLink
      >
    </nav>
    <button
      data-theme-toggle
      class="group relative col-start-3 grid h-42px w-42px cursor-pointer place-items-center justify-self-end border-0 bg-transparent p-0 text-ink-soft transition-colors duration-180 hover:text-ink lt-tablet:h-38px lt-tablet:w-38px"
      type="button"
      :aria-label="isDark ? '切换到亮色主题' : '切换到深色主题'"
      :aria-pressed="isDark"
      @click="toggleTheme"
    >
      <Icon
        :key="isDark ? 'sun' : 'moon'"
        class="h-19px w-19px animate-[theme-icon-in_260ms_cubic-bezier(0.22,1,0.36,1)] transition-transform duration-180 group-hover:rotate-10 group-active:scale-88"
        :icon="isDark ? sun : moon"
        aria-hidden="true"
      />
    </button>
  </header>
</template>
