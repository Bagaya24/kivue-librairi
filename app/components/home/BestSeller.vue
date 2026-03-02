<template>
  <section class="bestseller-section" ref="section">
    <!-- 3D Decorative circles -->
    <div class="deco-circle deco-circle-1"></div>
    <div class="deco-circle deco-circle-2"></div>
    <div class="deco-circle deco-circle-3"></div>

    <!-- Section Header -->
    <div class="bestseller-header" ref="headerEl">
      <div class="bestseller-label">
        <span class="label-dot"></span>
        <span class="label-text">Sélection du moment</span>
      </div>
      <h2 class="bestseller-title">
        Nos coups de <em>cœur</em>
      </h2>
      <p class="bestseller-subtitle">
        Les 3 ouvrages incontournables choisis par notre équipe.
      </p>
    </div>

    <!-- Top 3 Books - Flip Cards -->
    <div class="bestseller-grid">
      <div
        v-for="(book, index) in topBooks"
        :key="book.title"
        class="flip-perspective"
        :ref="el => setCardRef(el, index)"
        @mouseenter="(e) => onCardEnter(index)"
        @mouseleave="(e) => onCardLeave(index)"
        @mousemove="(e) => onCardMove(e, index)"
        @click="toggleFlip(index)"
      >
        <div class="flip-card" :class="{ flipped: flippedCards[index] }">
          <!-- FRONT -->
          <div class="flip-front">
            <div class="rank-badge">
              <span class="rank-number">{{ index + 1 }}</span>
            </div>
            <div class="card-cover">
              <img :src="book.imgPath" :alt="book.title" class="card-cover-img" />
              <div class="card-cover-overlay"></div>
            </div>
            <div class="card-body">
              <div class="card-rating">
                <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= book.rating }">★</span>
                <span class="rating-count">({{ book.reviews }})</span>
              </div>
              <h3 class="card-title">{{ book.title }}</h3>
              <p class="card-author">{{ book.author }}</p>
              <div class="card-footer">
                <span class="card-price">{{ book.price }}</span>
                <span class="flip-hint">Cliquer pour retourner ↻</span>
              </div>
            </div>
          </div>

          <!-- BACK (Synopsis) -->
          <div class="flip-back">
            <div class="back-content">
              <div class="back-top">
                <span class="back-label">Synopsis</span>
                <h3 class="back-title">{{ book.title }}</h3>
                <p class="back-author">par {{ book.author }}</p>
              </div>
              <div class="back-divider"></div>
              <p class="back-description">{{ book.description }}</p>
              <div class="back-footer">
                <span class="card-price">{{ book.price }}</span>
                <button class="card-btn">Commander →</button>
              </div>
              <span class="flip-hint-back">Cliquer pour retourner ↻</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

interface TopBook {
  title: string;
  author: string;
  rating: number;
  reviews: number;
  price: string;
  imgPath: string;
  description: string;
}

const topBooks = ref<TopBook[]>([
  {
    title: "Histoire générale de l'Afrique",
    author: "J. Ki-Zerbo",
    rating: 5,
    reviews: 128,
    price: "31.0$",
    imgPath: "/livre_afrique.jpg",
    description:
      "Un ouvrage magistral qui retrace l'histoire du continent africain, de la préhistoire à nos jours. Une lecture essentielle pour comprendre les racines de l'humanité. Ce livre de référence offre une perspective unique sur les civilisations, les empires et les cultures qui ont façonné le continent.",
  },
  {
    title: "Le Petit Prince",
    author: "Antoine de Saint-Exupéry",
    rating: 5,
    reviews: 342,
    price: "20.0$",
    imgPath: "/livre_petit_prince.jpg",
    description:
      "Un conte poétique et philosophique sous l'apparence d'un récit pour enfants. Un classique intemporel sur l'amour, l'amitié et la perte. À travers le voyage d'un petit prince venu d'un astéroïde, l'auteur nous invite à redécouvrir l'essentiel avec les yeux du cœur.",
  },
  {
    title: "Milk and Honey",
    author: "Rupi Kaur",
    rating: 4,
    reviews: 215,
    price: "25.0$",
    imgPath: "/livre_milk.jpg",
    description:
      "Un recueil de poésie brut et puissant sur la survie, la féminité, l'amour et la douleur. Divisé en quatre chapitres, chaque section explore une étape différente de la guérison. Des mots qui touchent le cœur et libèrent l'esprit.",
  },
]);

const section = ref<HTMLElement | null>(null);
const headerEl = ref<HTMLElement | null>(null);

const cardRefs = ref<(Element | null)[]>([]);
const setCardRef = (el: any, index: number) => {
  cardRefs.value[index] = el;
};

const flippedCards = ref<boolean[]>([false, false, false]);

function toggleFlip(index: number) {
  flippedCards.value[index] = !flippedCards.value[index];
}

function onCardEnter(index: number) {
  const el = cardRefs.value[index] as HTMLElement;
  if (!el) return;
  const flipCard = el.querySelector('.flip-card') as HTMLElement;
  if (flipCard) flipCard.style.transition = 'transform 0.1s ease-out';
}

function onCardLeave(index: number) {
  const el = cardRefs.value[index] as HTMLElement;
  if (!el) return;
  const flipCard = el.querySelector('.flip-card') as HTMLElement;
  if (flipCard) {
    flipCard.style.transition = 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
    // Reset tilt, keep flip state
    if (flippedCards.value[index]) {
      flipCard.style.transform = 'rotateY(180deg)';
    } else {
      flipCard.style.transform = 'rotateX(0) rotateY(0)';
    }
  }
}

function onCardMove(e: MouseEvent, index: number) {
  if (flippedCards.value[index]) return; // no tilt when flipped
  const el = cardRefs.value[index] as HTMLElement;
  if (!el) return;
  const flipCard = el.querySelector('.flip-card') as HTMLElement;
  if (!flipCard) return;

  const rect = el.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const rotateX = ((y - centerY) / centerY) * -10;
  const rotateY = ((x - centerX) / centerX) * 10;

  flipCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
}

let ctx: gsap.Context;

onMounted(() => {
  if (!section.value) return;

  ctx = gsap.context(() => {
    // Header
    gsap.from(headerEl.value, {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: headerEl.value,
        start: "top 85%",
      },
    });

    // Cards staggered
    const cards = cardRefs.value.filter(Boolean);
    gsap.from(cards, {
      opacity: 0,
      y: 100,
      scale: 0.88,
      rotateX: 12,
      duration: 1.2,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: section.value,
        start: "top 60%",
      },
    });

    // Decorative circles parallax on scroll
    gsap.to(".deco-circle-1", {
      y: -80,
      ease: "none",
      scrollTrigger: {
        trigger: section.value,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
    gsap.to(".deco-circle-2", {
      y: 60,
      ease: "none",
      scrollTrigger: {
        trigger: section.value,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  }, section.value);
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>

