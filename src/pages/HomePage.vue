<script setup lang="ts">
import { formatDate, notes } from "../lib/content";

const now = new Date();
const threeMonthsAgo = new Date(now);
threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);

const latestEntries = notes
  .filter((entry) => {
    const entryDate = new Date(`${entry.date}T00:00:00`);
    return entryDate >= threeMonthsAgo && entryDate <= now;
  })
  .slice(0, 4);

const hasRecentEntries = latestEntries.length > 0;
</script>

<template>
  <main
    class="mx-auto min-h-[calc(100vh-250px)] w-[min(1180px,calc(100vw-80px))] lt-tablet:w-[calc(100vw-40px)]"
  >
    <section
      class="grid min-h-[calc(100vh-112px)] items-center gap-[clamp(60px,7vw,120px)] py-[clamp(72px,9vh,120px)] lt-tablet:min-h-[calc(100vh-88px)] lt-tablet:grid-cols-[minmax(0,1fr)] lt-tablet:place-items-center lt-tablet:py-48px lt-tablet:pb-88px"
      :class="
        hasRecentEntries
          ? 'grid-cols-[minmax(0,1.58fr)_minmax(340px,0.9fr)]'
          : 'grid-cols-1 place-items-center'
      "
      aria-labelledby="hero-title"
    >
      <div class="w-full text-center">
        <h1
          id="hero-title"
          class="mx-auto my-0 max-w-820px font-serif font-500"
        >
          <span
            class="block text-[clamp(42px,4.5vw,66px)] leading-[1.15] lt-tablet:text-[clamp(38px,11vw,52px)]"
            >Hi, I'm Climb H, welcome to my
            <span
              class="relative whitespace-nowrap after:pointer-events-none after:absolute after:inset-x-[-7%] after:bottom-[-1%] after:top-[-4%] after:rotate--3 after:rounded-[52%_48%_55%_45%] after:border-2 after:border-accent after:content-empty"
              >space</span
            >.</span
          >
          <!-- <span class="home-intro__welcome">Hi, I'm climbh, welcome to my <span class="home-intro__accent">space</span>.</span> -->
        </h1>
      </div>

      <aside
        v-if="hasRecentEntries"
        class="relative flex min-w-0 self-stretch flex-col justify-center pt-20px lt-tablet:hidden"
        aria-labelledby="recent-title"
      >
        <header class="mb-22px ml-70px flex items-baseline gap-14px">
          <h2
            id="recent-title"
            class="m-0 font-serif text-22px font-500 leading-none tracking-[-0.04em]"
          >
            最近
          </h2>
          <p
            class="m-0 font-latin text-9px leading-none tracking-[0.16em] text-accent uppercase"
          >
            Recently published
          </p>
        </header>

        <ol
          class="relative m-0 grid list-none gap-0 p-0 before:absolute before:bottom-18px before:left-61px before:top-18px before:w-1px before:bg-line before:content-empty"
        >
          <li
            v-for="entry in latestEntries"
            :key="`${entry.type}-${entry.slug}`"
            class="relative grid min-h-88px grid-cols-[48px_28px_minmax(0,1fr)] items-center"
          >
            <time
              class="text-right font-latin text-10px leading-none tracking-[0.06em] text-ink-soft"
              :datetime="entry.date"
              >{{ formatDate(entry.date, false) }}</time
            >
            <span
              class="z-1 h-7px w-7px justify-self-center rounded-full bg-accent ring-5 ring-paper"
              aria-hidden="true"
            />
            <RouterLink
              class="group block min-w-0 border-b border-line py-18px pl-5px"
              :to="entry.href"
            >
              <div class="flex min-w-0 items-baseline justify-between gap-14px">
                <h3
                  class="m-0 min-w-0 overflow-hidden whitespace-nowrap font-serif text-[clamp(14px,1.35vw,18px)] font-500 leading-[1.35] tracking-[-0.025em] text-ellipsis transition duration-180 group-hover:translate-x-3px group-hover:text-accent"
                >
                  {{ entry.title }}
                </h3>
                <span
                  class="shrink-0 text-9px tracking-[0.08em] text-ink-soft transition-colors duration-180 group-hover:text-accent"
                  >笔记</span
                >
              </div>
            </RouterLink>
          </li>
        </ol>

        <!-- <RouterLink
          class="group ml-76px mt-16px inline-flex w-fit items-center gap-8px text-10px tracking-[0.08em] text-ink-soft transition-colors duration-180 hover:text-accent"
          to="/notes"
          aria-label="查看全部笔记"
          >查看全部
          <span
            class="text-accent transition-transform duration-180 group-hover:translate-x-3px"
            >→</span
          >
        </RouterLink> -->
      </aside>
    </section>
  </main>
</template>
