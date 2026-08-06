<script setup lang="ts">
import { RouterLink } from "vue-router";
import { groupWorksByCategory } from "../lib/content";
import type { ContentEntry } from "../types/content";

const groups = groupWorksByCategory();

function isExternalLink(link?: string) {
  return Boolean(link && /^https?:\/\//i.test(link));
}

function workLinkComponent(work: ContentEntry) {
  return isExternalLink(work.link) ? "a" : RouterLink;
}

function workLinkProps(work: ContentEntry) {
  if (isExternalLink(work.link)) {
    return {
      href: work.link,
      target: "_blank",
      rel: "noopener noreferrer",
    };
  }
  return { to: work.link ?? work.href };
}
</script>

<template>
  <main
    class="work-archive mx-auto min-h-[calc(100vh-250px)] w-[min(1180px,calc(100vw-80px))]"
  >
    <h1
      class="absolute m--1px h-1px w-1px overflow-hidden border-0 p-0 whitespace-nowrap [clip:rect(0_0_0_0)]"
    >
      作品
    </h1>

    <div v-if="groups.size" class="pb-120px pt-45px lt-tablet:pt-20px">
      <section
        v-for="[category, entries] in groups"
        :key="category"
        class="work-category relative pb-42px pt-38px lt-tablet:pb-34px lt-tablet:pt-32px"
      >
        <h2 class="archive-display-label relative z-0 m-0 select-none">
          {{ category }}
        </h2>
        <ol
          class="relative z-1 m-0 grid list-none grid-cols-3 gap-12px px-[clamp(0px,5vw,70px)] lt-tablet:grid-cols-1 lt-tablet:gap-4px lt-tablet:px-0"
        >
          <li v-for="(work, index) in entries" :key="work.slug">
            <component
              :is="workLinkComponent(work)"
              class="group grid min-h-142px grid-cols-[42px_1fr] gap-16px px-20px py-22px transition-transform duration-180 hover:translate-x-5px lt-tablet:min-h-110px lt-tablet:px-10px lt-tablet:py-18px"
              v-bind="workLinkProps(work)"
            >
              <span
                class="grid h-34px w-34px place-items-center rounded-full border border-line-strong font-latin text-10px leading-none text-accent transition duration-180 group-hover:-rotate-8 group-hover:border-accent group-hover:bg-accent group-hover:text-paper"
                aria-hidden="true"
                >{{ String(index + 1).padStart(2, "0") }}</span
              >
              <div>
                <h3
                  class="archive-entry__title mb-8px mt-1px font-serif font-500 leading-[1.4] tracking-[-0.025em] transition-colors duration-180 group-hover:text-accent"
                >
                  {{ work.title }}
                  <span
                    v-if="work.link"
                    class="ml-4px inline-block font-sans text-12px leading-none text-accent transition-transform duration-180 group-hover:translate-x-2px group-hover:-translate-y-2px"
                    aria-hidden="true"
                    >↗</span
                  >
                </h3>
                <p
                  class="m-0 line-clamp-2 overflow-hidden text-12px leading-[1.65] text-ink-soft"
                >
                  {{ work.summary }}
                </p>
              </div>
            </component>
          </li>
        </ol>
      </section>
    </div>
    <p v-else class="my-70px font-serif text-20px leading-[1.5] text-ink-soft">
      我还没作品呢…
    </p>
  </main>
</template>
