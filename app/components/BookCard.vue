<template>
  <NuxtLink class="book-card-link" :to="`/book/${title.replace(/\s+/g, '-')}`">
    <div class="book-card" @mouseenter="onEnter" @mouseleave="onLeave" @mousemove="onMove" ref="card">
      <!-- Book cover with 3D tilt -->
      <div class="book-cover" ref="cover">
        <div class="book-cover-img" :style="{ backgroundImage: `url(${imgPath})` }"></div>
        <div class="book-cover-shine" ref="shine"></div>
        <div class="book-spine"></div>
      </div>

      <!-- Info -->
      <div class="book-info">
        <p class="book-title">{{ title }}</p>
        <p class="book-author">{{ autor }}</p>
        <div class="book-rating">
          <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= rating }">★</span>
        </div>
        <p class="book-price">{{ price }}</p>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
interface Props {
  title: string;
  autor: string;
  rating: number;
  price: string;
  imgPath: string;
}

defineProps<Props>();

const card = ref<HTMLElement | null>(null);
const cover = ref<HTMLElement | null>(null);
const shine = ref<HTMLElement | null>(null);

function onMove(e: MouseEvent) {
  if (!cover.value || !shine.value || !card.value) return;
  const rect = card.value.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const rotateX = ((y - centerY) / centerY) * -8;
  const rotateY = ((x - centerX) / centerX) * 8;

  cover.value.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
  shine.value.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.25) 0%, transparent 60%)`;
}

function onEnter() {
  if (!cover.value) return;
  cover.value.style.transition = 'transform 0.15s ease-out';
}

function onLeave() {
  if (!cover.value || !shine.value) return;
  cover.value.style.transition = 'transform 0.5s ease-out';
  cover.value.style.transform = 'perspective(600px) rotateX(0) rotateY(0) scale3d(1,1,1)';
  shine.value.style.background = 'transparent';
}
</script>
