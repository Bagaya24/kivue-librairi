<template>
  <section class="new-arrivals" ref="section">
    <!-- Section Header -->
    <div class="section-header" ref="header">
      <div class="header-left">
        <div class="header-label" ref="label">
          <span class="label-line"></span>
          <span class="label-text">Nouveautés</span>
        </div>
        <h2 class="header-title" ref="title">
          Derniers <br /><em>arrivages</em>
        </h2>
        <p class="header-subtitle" ref="subtitle">
          Fraîchement arrivés — des ouvrages triés sur le volet pour nourrir votre curiosité.
        </p>
      </div>
      <NuxtLink to="/categories" class="header-cta" ref="cta">
        <span>Voir tout</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </NuxtLink>
    </div>

    <!-- Horizontal Scroll Track -->
    <div class="books-track-wrapper" ref="trackWrapper">
      <div class="books-track" ref="track">
        <div v-for="(livre, index) in livres" :key="livre.title" class="book-slot" :ref="el => setBookRef(el, index)">
          <BookCard :title="livre.title" :autor="livre.autor" :rating="livre.rating" :price="livre.price"
            :img-path="livre.imgPath" />
        </div>
      </div>
    </div>

    <!-- Scroll progress bar -->
    <div class="scroll-progress-bar" ref="progressBarWrap">
      <div class="scroll-progress-fill" ref="progressFill"></div>
    </div>
  </section>
</template>

<script setup lang="ts">
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import BookCard from "../BookCard.vue";

gsap.registerPlugin(ScrollTrigger);

interface Livre {
  title: string;
  autor: string;
  rating: number;
  price: string;
  imgPath: string;
}

const livres = ref<Livre[]>([
  {
    title: "Le petit prince",
    autor: "Antoine de Saint-Exupéry",
    rating: 4,
    price: "20.0$",
    imgPath: "/livre_petit_prince.jpg",
  },
  {
    title: "Harry Potter",
    autor: "J.K. Rowling",
    rating: 4,
    price: "70.0$",
    imgPath: "/livre_harry.jpg",
  },
  {
    title: "I'm Not Your Negro",
    autor: "James Baldwin",
    rating: 3,
    price: "15.0$",
    imgPath: "/livre_negro.jpg",
  },
  {
    title: "Le Petit Robert",
    autor: "Robert",
    rating: 5,
    price: "30.0$",
    imgPath: "/livre_robert.jpg",
  },
  {
    title: "Milk and Honey",
    autor: "Rupi Kaur",
    rating: 4,
    price: "25.0$",
    imgPath: "/livre_milk.jpg",
  },
  {
    title: "Milk and Honey",
    autor: "Rupi Kaur",
    rating: 4,
    price: "25.0$",
    imgPath: "/livre_milk.jpg",
  },
]);

const section = ref<HTMLElement | null>(null);
const header = ref<HTMLElement | null>(null);
const label = ref<HTMLElement | null>(null);
const title = ref<HTMLElement | null>(null);
const subtitle = ref<HTMLElement | null>(null);
const cta = ref<HTMLElement | null>(null);
const track = ref<HTMLElement | null>(null);
const trackWrapper = ref<HTMLElement | null>(null);

const bookRefs = ref<(Element | null)[]>([]);
const setBookRef = (el: any, index: number) => {
  bookRefs.value[index] = el;
};

let ctx: gsap.Context;

onMounted(() => {
  if (!section.value || !track.value || !trackWrapper.value) return;

  ctx = gsap.context(() => {
    // === Header Entry ===
    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: header.value,
        start: "top 85%",
      },
    });

    headerTl.from(label.value, {
      opacity: 0,
      x: -30,
      duration: 0.8,
      ease: "power2.out",
    });

    headerTl.from(title.value, {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: "power3.out",
    }, 0.15);

    headerTl.from(subtitle.value, {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power2.out",
    }, 0.35);

    headerTl.from(cta.value, {
      opacity: 0,
      x: 20,
      duration: 0.6,
      ease: "power2.out",
    }, 0.4);

    // === Books appear one by one when section enters ===
    const bookEls = bookRefs.value.filter(Boolean);

    gsap.from(bookEls, {
      opacity: 0,
      y: 60,
      scale: 0.9,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: section.value, // On utilise la section entière
        start: "top top",      // On bloque quand le haut de la section touche le haut
        end: "+=1000",         // On bloque pendant 1000px de scroll
        scrub: 1,
        pin: window.innerWidth > 768,             // Bloque l'écran uniquement si > 768px
        pinSpacing: true,      // Laisse l'espace pour le scroll (obligatoire pour le pin)
        anticipatePin: 1,
      },
    });

  }, section.value);
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>
