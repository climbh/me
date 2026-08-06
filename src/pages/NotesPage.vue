<script setup lang="ts">
import { formatDate, groupNotesByYear } from "../lib/content";

const groups = groupNotesByYear();
</script>

<template>
  <main
    class="note-archive mx-auto min-h-[calc(100vh-250px)] w-[min(800px,calc(100vw-80px))]"
  >
    <h1
      class="absolute m--1px h-1px w-1px overflow-hidden border-0 p-0 whitespace-nowrap [clip:rect(0_0_0_0)]"
    >
      笔记
    </h1>

    <div v-if="groups.size" class="w-full pb-120px pt-55px lt-tablet:pt-30px">
      <section
        v-for="[year, entries] in groups"
        :key="year"
        class="archive-section year-archive relative pb-38px pl-[clamp(42px,8vw,48px)] pt-92px lt-tablet:pb-16px lt-tablet:pl-24px lt-tablet:pt-60px"
      >
        <span
          class="archive-display-label archive-display-label--year year-archive__number absolute left-0 top-24px z-0 select-none lt-tablet:top-24px"
          aria-hidden="true"
          >{{ year }}</span
        >
        <ol
          class="relative z-1 m-0 grid list-none gap-10px p-0 lt-tablet:gap-4px"
        >
          <li v-for="note in entries" :key="note.slug">
            <RouterLink
              class="flex w-fit max-w-full items-baseline gap-8px transition duration-180 hover:translate-x-8px hover:text-accent lt-tablet:w-full lt-tablet:gap-6px lt-tablet:py-13px"
              :to="note.href"
            >
              <h2
                class="archive-entry__title m-0 min-w-0 overflow-hidden whitespace-nowrap font-serif font-500 leading-[1.45] tracking-[-0.035em] text-ink opacity-76 text-ellipsis"
              >
                {{ note.title }}
              </h2>
              <span
                class="flex-none text-12px text-ink opacity-36"
                aria-hidden="true"
                >·</span
              >
              <time
                class="flex-none font-latin text-13px leading-[1.4] tracking-[0.05em] text-ink opacity-48 lt-tablet:text-11px"
                :datetime="note.date"
                >{{ formatDate(note.date, false) }}</time
              >
            </RouterLink>
          </li>
        </ol>
      </section>
    </div>
    <p v-else class="my-70px font-serif text-20px leading-[1.5] text-ink-soft">
      我还没有写下第一则笔记。
    </p>
  </main>
</template>
