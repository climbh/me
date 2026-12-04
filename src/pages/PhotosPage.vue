<script setup lang="ts">
import "img-auto-parallax/define";
import { Icon } from "@iconify/vue";
import info from "@iconify-icons/lucide/info";
import lock from "@iconify-icons/lucide/lock";
import galleryHorizontal from "@iconify-icons/lucide/gallery-horizontal";
import layoutGrid from "@iconify-icons/lucide/layout-grid";
import { computed, nextTick, ref } from "vue";
import {
  PHOTO_PASSWORD_MAX_LENGTH,
  verifyPhotoPassword,
} from "../lib/photoAccess";
import { photos } from "../lib/photos";
import type { PhotoEntry } from "../lib/photos";

const viewer = ref<HTMLDialogElement>();
const accessDialog = ref<HTMLDialogElement>();
const passwordInput = ref<HTMLInputElement>();
const selectedPhoto = ref<PhotoEntry>();
const showDetailsOnHover = ref(false);
const layoutMode = ref<"grid" | "justified">("grid");
const restrictedPhotosUnlocked = ref(false);
const password = ref("");
const passwordError = ref("");
let passwordCheckSequence = 0;
let accessTrigger: HTMLButtonElement | undefined;
let viewerTrigger: HTMLButtonElement | undefined;
let lastViewedPhotoId: string | undefined;
const passwordDigits = computed(() =>
  Array.from(
    { length: PHOTO_PASSWORD_MAX_LENGTH },
    (_, index) => password.value[index] ?? "",
  ),
);

function formatPhotoDate(date: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(new Date(`${date}T00:00:00`))
    .replace(/\//g, ".");
}

function openPhoto(photo: PhotoEntry, event: Event) {
  if (!canViewPhoto(photo)) {
    accessTrigger = event.currentTarget as HTMLButtonElement;
    void requestPhotoAccess();
    return;
  }

  viewerTrigger = event.currentTarget as HTMLButtonElement;
  selectedPhoto.value = photo;
  viewer.value?.showModal();
}

function canViewPhoto(photo: PhotoEntry) {
  return !photo.restricted || restrictedPhotosUnlocked.value;
}

function photoLayoutStyle(photo: PhotoEntry) {
  const ratio = photo.width / photo.height;

  return {
    "--photo-ratio": ratio,
    "--photo-basis": `${ratio * 220}px`,
  };
}

async function switchLayoutMode() {
  const cards = Array.from(
    document.querySelectorAll<HTMLElement>("[data-photo-card]"),
  );
  const viewportCenter = window.innerHeight / 2;
  const visibleCards = cards.filter((card) => {
    const rect = card.getBoundingClientRect();
    return rect.bottom > 0 && rect.top < window.innerHeight;
  });
  const rememberedCard = visibleCards.find(
    (card) => card.dataset.photoId === lastViewedPhotoId,
  );
  const anchorCard =
    rememberedCard ??
    visibleCards.reduce<HTMLElement | undefined>((closest, card) => {
      if (!closest) return card;

      const cardRect = card.getBoundingClientRect();
      const closestRect = closest.getBoundingClientRect();
      const cardDistance = Math.abs(
        cardRect.top + cardRect.height / 2 - viewportCenter,
      );
      const closestDistance = Math.abs(
        closestRect.top + closestRect.height / 2 - viewportCenter,
      );

      return cardDistance < closestDistance ? card : closest;
    }, undefined);
  const anchorId = anchorCard?.dataset.photoId;
  const anchorCenterBefore = anchorCard
    ? anchorCard.getBoundingClientRect().top +
      anchorCard.getBoundingClientRect().height / 2
    : undefined;

  layoutMode.value = layoutMode.value === "grid" ? "justified" : "grid";

  if (!anchorId || anchorCenterBefore === undefined) return;

  await nextTick();
  requestAnimationFrame(() => {
    const updatedCard = Array.from(
      document.querySelectorAll<HTMLElement>("[data-photo-card]"),
    ).find((card) => card.dataset.photoId === anchorId);

    if (!updatedCard) return;

    const updatedRect = updatedCard.getBoundingClientRect();
    const anchorCenterAfter = updatedRect.top + updatedRect.height / 2;
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;

    root.style.scrollBehavior = "auto";
    window.scrollBy(0, anchorCenterAfter - anchorCenterBefore);
    root.style.scrollBehavior = previousScrollBehavior;
  });
}

async function requestPhotoAccess() {
  passwordCheckSequence += 1;
  password.value = "";
  passwordError.value = "";
  accessDialog.value?.showModal();
  await nextTick();
  passwordInput.value?.focus();
}

async function tryUnlockRestrictedPhotos(candidate: string) {
  const checkSequence = ++passwordCheckSequence;
  const isCorrect = await verifyPhotoPassword(candidate);

  if (checkSequence !== passwordCheckSequence || candidate !== password.value)
    return;

  if (!isCorrect) {
    if (candidate.length < PHOTO_PASSWORD_MAX_LENGTH) return;

    password.value = "";
    passwordError.value = "密码不正确";
    passwordInput.value?.focus();
    return;
  }

  restrictedPhotosUnlocked.value = true;
  accessDialog.value?.close();
  password.value = "";

  const trigger = accessTrigger;
  accessTrigger = undefined;
  requestAnimationFrame(() => trigger?.blur());
}

function handlePasswordInput(event: Event) {
  const input = event.target as HTMLInputElement;
  password.value = input.value
    .replace(/\D/g, "")
    .slice(0, PHOTO_PASSWORD_MAX_LENGTH);
  input.value = password.value;
  passwordError.value = "";

  if (password.value) void tryUnlockRestrictedPhotos(password.value);
}

function closeAccessDialog() {
  passwordCheckSequence += 1;
  accessDialog.value?.close();
  accessTrigger = undefined;
  password.value = "";
  passwordError.value = "";
}

function closeAccessOnBackdrop(event: MouseEvent) {
  if (event.target === accessDialog.value) closeAccessDialog();
}

function closePhoto() {
  viewer.value?.close();
}

function clearViewerFocus() {
  const trigger = viewerTrigger;
  viewerTrigger = undefined;
  requestAnimationFrame(() => trigger?.blur());
}

function closeOnBackdrop(event: MouseEvent) {
  if (event.target === viewer.value) closePhoto();
}
</script>

<template>
  <main
    class="photo-diary mx-auto min-h-[calc(100vh-250px)] w-[calc(100vw-88px)] pb-54px lt-tablet:w-[calc(100vw-48px)] lt-tablet:pb-90px"
  >
    <button
      class="photo-info-toggle fixed left-46px top-84px z-30 grid h-32px w-32px cursor-pointer place-items-center border-0 bg-transparent p-0 text-ink-soft transition duration-180 hover:text-ink lt-tablet:left-22px lt-tablet:top-68px"
      type="button"
      :aria-label="showDetailsOnHover ? '关闭照片悬浮信息' : '开启照片悬浮信息'"
      :aria-pressed="showDetailsOnHover"
      :title="showDetailsOnHover ? '关闭照片悬浮信息' : '开启照片悬浮信息'"
      @click="showDetailsOnHover = !showDetailsOnHover"
    >
      <Icon
        class="h-17px w-17px transition-transform duration-180 active:scale-90"
        :class="showDetailsOnHover ? 'text-ink' : 'text-ink-soft'"
        :icon="info"
        aria-hidden="true"
      />
      <span
        v-if="showDetailsOnHover"
        class="absolute bottom-2px h-3px w-3px rounded-full bg-accent"
        aria-hidden="true"
      />
    </button>

    <button
      class="photo-layout-toggle fixed left-46px top-116px z-30 grid h-32px w-32px cursor-pointer place-items-center border-0 bg-transparent p-0 text-ink-soft transition duration-180 hover:text-ink lt-tablet:left-22px lt-tablet:top-68px"
      type="button"
      :aria-label="
        layoutMode === 'grid' ? '切换到等高行相册' : '切换到规则网格'
      "
      :title="layoutMode === 'grid' ? '等高行相册' : '规则网格'"
      @click="switchLayoutMode"
    >
      <Icon
        class="h-17px w-17px transition-transform duration-180 active:scale-90"
        :icon="layoutMode === 'grid' ? galleryHorizontal : layoutGrid"
        aria-hidden="true"
      />
    </button>

    <ol
      v-if="photos.length"
      class="photo-grid m-0 list-none p-0 pt-54px lt-tablet:pt-32px"
      :class="`photo-grid--${layoutMode}`"
    >
      <li
        v-for="(photo, index) in photos"
        :key="photo.id"
        class="photo-card min-w-0"
        data-photo-card
        :data-photo-id="photo.id"
        :style="photoLayoutStyle(photo)"
        @mouseenter="lastViewedPhotoId = photo.id"
      >
        <button
          class="photo-card__image group relative block w-full cursor-zoom-in overflow-hidden border-0 bg-paper-raised p-0 text-left"
          type="button"
          :aria-label="`查看大图：${photo.caption}`"
          @click="openPhoto(photo, $event)"
        >
          <img-auto-parallax
            v-if="canViewPhoto(photo)"
            class="block h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.025]"
            :src="photo.image"
            :alt="photo.alt"
            :loading="index < 2 ? 'eager' : 'lazy'"
            decoding="async"
            focus-blur="0.4"
            focus-blur-on="hover"
            smoothing="300"
            trigger="hover"
          />
          <span
            v-else
            class="absolute inset-0 grid place-items-center bg-paper-raised text-ink-soft"
          >
            <span class="grid place-items-center gap-9px">
              <Icon class="h-17px w-17px" :icon="lock" aria-hidden="true" />
              <span class="text-9px tracking-[0.14em]">受限照片</span>
            </span>
          </span>
          <div
            v-if="showDetailsOnHover && canViewPhoto(photo)"
            class="pointer-events-none absolute inset-0 flex translate-y-6px flex-col justify-end bg-gradient-to-t from-black/78 via-black/12 to-transparent p-20px text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <p
              class="m-0 font-serif text-15px leading-[1.55] tracking-[-0.01em]"
            >
              {{ photo.caption }}
            </p>
            <p
              class="mb-0 mt-7px flex gap-9px font-latin text-9px tracking-[0.1em] text-white/72 uppercase"
            >
              <time :datetime="photo.date">{{
                formatPhotoDate(photo.date)
              }}</time>
              <span aria-hidden="true">/</span>
              <span>{{ photo.location }}</span>
            </p>
          </div>
        </button>
      </li>
    </ol>

    <p v-else class="my-70px font-serif text-20px leading-[1.5] text-ink-soft">
      第一张照片正在路上。
    </p>

    <dialog
      ref="accessDialog"
      class="password-dialog m-auto w-[min(410px,calc(100vw-24px))] border-0 bg-transparent p-0 text-white"
      aria-labelledby="photo-access-title"
      @click="closeAccessOnBackdrop"
    >
      <div class="px-8px pb-8px pt-10px">
        <h2
          id="photo-access-title"
          class="mb-20px mt-0 text-center font-serif text-17px font-500 tracking-[-0.025em] text-white"
        >
          请输入访问密码
        </h2>

        <label
          class="relative mx-auto flex w-fit cursor-text gap-8px"
          for="photo-password"
        >
          <span
            v-for="(digit, index) in passwordDigits"
            :key="index"
            class="grid h-50px w-[clamp(38px,11vw,48px)] place-items-center border bg-white/12 font-latin text-18px text-white shadow-[0_8px_30px_rgba(0,0,0,0.14)] backdrop-blur-8px transition-colors"
            :class="
              index < password.length
                ? 'border-white/80 bg-white/20'
                : index === password.length
                  ? 'border-white/48'
                  : 'border-white/20'
            "
            aria-hidden="true"
            >{{ digit ? "•" : "" }}</span
          >
          <input
            id="photo-password"
            ref="passwordInput"
            class="absolute inset-0 h-full w-full cursor-text border-0 bg-transparent opacity-0 outline-none"
            type="text"
            name="photo-access-code"
            inputmode="numeric"
            pattern="[0-9]*"
            :maxlength="PHOTO_PASSWORD_MAX_LENGTH"
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            data-1p-ignore
            data-lpignore="true"
            data-form-type="other"
            aria-label="最多六位数字访问密码"
            :value="password"
            :aria-invalid="Boolean(passwordError)"
            :aria-describedby="
              passwordError ? 'photo-password-error' : undefined
            "
            @input="handlePasswordInput"
          />
        </label>

        <p
          id="photo-password-error"
          class="mb-0 mt-10px min-h-18px text-center text-10px text-white/68"
          role="alert"
        >
          {{ passwordError }}
        </p>

        <button
          class="mx-auto mt-4px block cursor-pointer border-0 bg-transparent px-14px py-8px text-10px text-white/62 transition-colors hover:text-white"
          type="button"
          @click="closeAccessDialog"
        >
          取消
        </button>
      </div>
    </dialog>

    <dialog
      ref="viewer"
      class="photo-viewer m-auto max-h-none max-w-none border-0 bg-transparent p-0 text-paper"
      aria-label="照片大图"
      @click="closeOnBackdrop"
      @close="clearViewerFocus"
    >
      <div
        v-if="selectedPhoto"
        class="grid max-h-[92vh] max-w-[92vw] place-items-center gap-14px"
      >
        <div
          class="photo-viewer__frame"
          :style="`--viewer-ratio: ${selectedPhoto.width / selectedPhoto.height}`"
        >
          <img-auto-parallax
            class="block h-full w-full object-contain shadow-[0_28px_80px_rgba(0,0,0,0.38)]"
            :src="selectedPhoto.image"
            :alt="selectedPhoto.alt"
          />
        </div>
      </div>
    </dialog>
  </main>
</template>

<style scoped>
.photo-grid {
  gap: 18px;
}

.photo-grid--grid {
  display: grid;

  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.photo-grid--justified {
  display: flex;
  flex-wrap: wrap;
}

.photo-grid--justified::after {
  flex-basis: 320px;
  flex-grow: 999;
  min-width: 28%;
  content: "";
}

.photo-grid--justified .photo-card {
  flex-basis: var(--photo-basis);
  flex-grow: var(--photo-ratio);
}

.photo-grid--justified .photo-card__image {
  aspect-ratio: var(--photo-ratio);
}

.photo-card__image {
  aspect-ratio: 4 / 3;
}

.photo-viewer {
  width: 100vw;
  height: 100vh;
}

.photo-viewer__frame {
  width: min(92vw, calc(82vh * var(--viewer-ratio)));
  max-height: 82vh;

  aspect-ratio: var(--viewer-ratio);
}

.photo-viewer[open] {
  display: grid;

  place-items: center;
}

.photo-viewer::backdrop {
  background: rgba(12, 12, 10, 0.92);

  backdrop-filter: blur(10px);
}

.password-dialog::backdrop {
  background: rgba(12, 12, 10, 0.76);

  backdrop-filter: blur(8px);
}

.photo-diary.page-enter-active .photo-card {
  opacity: 0;
  animation: photo-cascade-in 720ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.photo-diary.page-enter-active .photo-card:nth-child(1) {
  animation-delay: 140ms;
}
.photo-diary.page-enter-active .photo-card:nth-child(2) {
  animation-delay: 210ms;
}
.photo-diary.page-enter-active .photo-card:nth-child(3) {
  animation-delay: 280ms;
}
.photo-diary.page-enter-active .photo-card:nth-child(4) {
  animation-delay: 350ms;
}
.photo-diary.page-enter-active .photo-card:nth-child(5) {
  animation-delay: 420ms;
}
.photo-diary.page-enter-active .photo-card:nth-child(6) {
  animation-delay: 490ms;
}

@keyframes photo-cascade-in {
  from {
    opacity: 0;
    transform: translateY(22px);

    filter: blur(3px);
  }
  to {
    opacity: 1;
    transform: translateY(0);

    filter: blur(0);
  }
}

@media (max-width: 1200px) {
  .photo-grid--grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 800px) {
  .photo-grid--grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .photo-grid--grid {
    grid-template-columns: 1fr;
  }

  .photo-grid--justified .photo-card {
    flex-basis: 100%;
    flex-grow: 0;
  }
}

@media (hover: none) {
  .photo-info-toggle {
    display: none;
  }
}
</style>
