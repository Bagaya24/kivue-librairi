<template>
  <section class="rayon-section" ref="section">
    <!-- Header -->
    <div class="rayon-header" ref="headerEl">
      <div class="rayon-label">
        <span class="rayon-label-line"></span>
        <span>Explorer</span>
      </div>
      <h2 class="rayon-title">
        Nos <em>Rayons</em>
      </h2>
      <p class="rayon-subtitle">
        De la littérature africaine aux sciences techniques, explorez notre vaste collection.
      </p>
    </div>

    <!-- Timeline + Rayons -->
    <div class="rayon-timeline-wrapper">
      <!-- Vertical timeline line -->
      <div v-if="!isMobile" class="timeline-track">
        <div class="timeline-track-fill" ref="trackFill"></div>
      </div>

      <!-- Rayon items -->
      <div v-for="(rayon, index) in rayons" :key="rayon.name" class="rayon-row" :class="{ reverse: index % 2 !== 0 }"
        :ref="el => setRowRef(el, index)">
        <!-- Timeline dot -->
        <div class="rayon-dot-col">
          <div class="rayon-dot" :ref="el => setDotRef(el, index)">
            <span class="rayon-dot-number">{{ String(index + 1).padStart(2, '0') }}</span>
          </div>
        </div>

        <!-- Image -->
        <div class="rayon-img-col">
          <div class="rayon-img-wrapper" :ref="el => setImgRef(el, index)">
            <img :src="rayon.image" :alt="rayon.name" class="rayon-img" />
            <div class="rayon-img-overlay"></div>
          </div>
        </div>

        <!-- Content -->
        <div class="rayon-content-col" :ref="el => setContentRef(el, index)">
          <component :is="rayon.icon" class="rayon-icon" />
          <h3 class="rayon-name">{{ rayon.name }}</h3>
          <p class="rayon-description">{{ rayon.description }}</p>
          <NuxtLink to="/" class="rayon-link">
            Découvrir →
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import {
  GlobeEuropeAfricaIcon,
  AcademicCapIcon,
  LifebuoyIcon,
  BookOpenIcon,
  PaintBrushIcon,
  SparklesIcon,
} from "@heroicons/vue/24/solid";

gsap.registerPlugin(ScrollTrigger);

const rayons = [
  {
    name: "Afrique",
    icon: GlobeEuropeAfricaIcon,
    description: "Explorez la richesse littéraire du continent à travers romans, essais et récits historiques africains.",
    image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=800&q=80",
  },
  {
    name: "Histoire",
    icon: LifebuoyIcon,
    description: "Plongez dans les grandes époques de l'humanité, des civilisations anciennes aux événements modernes.",
    image: "https://images.unsplash.com/photo-1582034438152-77bc94ffa6ae?q=80&w=1146&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Scolaire",
    icon: AcademicCapIcon,
    description: "Manuels, cahiers d'exercices et ouvrages de référence pour accompagner votre parcours académique.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
  },
  {
    name: "BD",
    icon: BookOpenIcon,
    description: "Bandes dessinées, mangas et romans graphiques pour tous les âges et tous les goûts.",
    image: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=800&q=80",
  },
  {
    name: "Philosophie",
    icon: SparklesIcon,
    description: "Des penseurs classiques aux philosophes contemporains, nourrissez votre réflexion et votre esprit critique.",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
  },
  {
    name: "Arts",
    icon: PaintBrushIcon,
    description: "Livres d'art, beaux livres et monographies pour découvrir les plus grands mouvements artistiques.",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80",
  },
];

const { isMobile } = useDevice();

const section = ref<HTMLElement | null>(null);
const headerEl = ref<HTMLElement | null>(null);
const trackFill = ref<HTMLElement | null>(null);

const rowRefs = ref<(Element | null)[]>([]);
const dotRefs = ref<(Element | null)[]>([]);
const imgRefs = ref<(Element | null)[]>([]);
const contentRefs = ref<(Element | null)[]>([]);

const setRowRef = (el: any, i: number) => { rowRefs.value[i] = el; };
const setDotRef = (el: any, i: number) => { dotRefs.value[i] = el; };
const setImgRef = (el: any, i: number) => { imgRefs.value[i] = el; };
const setContentRef = (el: any, i: number) => { contentRefs.value[i] = el; };

let ctx: gsap.Context;

onMounted(() => {
  if (!section.value) return;

  ctx = gsap.context(() => {
    // Header
    gsap.from(headerEl.value, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: headerEl.value,
        start: "top 85%",
      },
    });

    // Timeline track fill grows as you scroll
    gsap.fromTo(trackFill.value, { scaleY: 0 }, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: ".rayon-timeline-wrapper",
        start: "top 60%",
        end: "bottom 40%",
        scrub: 1,
      },
    });

    // Each row
    rayons.forEach((_, i) => {
      const row = rowRefs.value[i];
      const dot = dotRefs.value[i];
      const img = imgRefs.value[i];
      const content = contentRefs.value[i];
      if (!row || !dot || !img || !content) return;

      // Dot lights up
      gsap.from(dot, {
        scale: 0,
        duration: 0.6,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: row,
          start: "top 70%",
        },
      });

      // Image parallax
      gsap.fromTo((img as HTMLElement).querySelector('.rayon-img'), {
        yPercent: -15,
      }, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: row,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Image wrapper reveal
      const isEven = i % 2 === 0;
      gsap.from(img, {
        opacity: 0,
        x: isEven ? -80 : 80,
        scale: 0.92,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: row,
          start: "top 75%",
        },
      });

      // Content reveal
      gsap.from(content, {
        opacity: 0,
        x: isEven ? 60 : -60,
        y: 30,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: row,
          start: "top 70%",
        },
      });
    });
  }, section.value);
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>
