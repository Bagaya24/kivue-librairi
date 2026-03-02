<template>
  <!-- Hero section wrapper — extra height for pin scroll distance -->
  <div ref="heroWrapper" class="hero-wrapper">
    <div class="w-full relative inset-x-0 h-screen overflow-hidden" ref="hero">
      <img src="/librairi_2.jpg" alt="des livres" ref="heroImage"
        class="absolute inset-0 w-full h-full object-cover will-change-transform" />
      <div class="absolute h-full w-full bg-linear-to-tr from-blue-950/90 to-black/10" ref="overlay"></div>

      <!-- Left content -->
      <div
        class="absolute inset-0 md:inset-auto md:h-1/2 md:w-1/2 md:top-16 flex justify-center items-center p-6 md:pl-8">
        <div class="w-full md:w-3/4 h-auto md:h-3/4 flex flex-col gap-4">
          <h1 class="hero-title">
            <span>Éveillez votre</span>
            <span><span class="text-blue-700">ésprit</span> au kivu.</span>
          </h1>
          <h3 class="hero-description">
            Votre destination literaire au coeur de Goma. Decouvrez une sélection soigneusement choisie d'ouvrage locaux
            et internationaux, de la literature classique aux derniers nouveautées.
          </h3>
          <div class="flex flex-col sm:flex-row gap-4" ref="buttons">
            <Button title="Découvrir les nouveautées →" bg-color="bg-blue-700"
              tailwing-class="shadow-lg hover:shadow-xl shadow-blue-700/50 w-full sm:w-auto" to="/" />
            <Button title="Nos catégorie" bg-color="bg-gray-400/30"
              tailwing-class="border-1 border-gray-300 shadow-lg hover:shadow-2xl hover:bg-gray-400/40 w-full sm:w-auto"
              to="/" />
          </div>
        </div>
      </div>

      <!-- Right side: Vertical Timeline -->
      <div class="timeline-container" ref="timelineContainer">
        <h4 class="timeline-header" ref="timelineHeader">Heures d'ouverture</h4>
        <div class="timeline">
          <div class="timeline-line">
            <div class="timeline-line-progress" ref="timelineProgress"></div>
          </div>
          <div v-for="(day, index) in schedule" :key="day.day" :ref="el => setDayRef(el, index)" class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
              <span class="timeline-day">{{ day.day }}</span>
              <span class="timeline-hours">{{ day.hours }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import gsap from 'gsap'
import { SplitText, ScrollTrigger } from 'gsap/all'

gsap.registerPlugin(SplitText, ScrollTrigger);

const schedule = [
  { day: 'Lundi', hours: '08h00 - 18h00' },
  { day: 'Mardi', hours: '08h00 - 18h00' },
  { day: 'Mercredi', hours: '08h00 - 18h00' },
  { day: 'Jeudi', hours: '08h00 - 18h00' },
  { day: 'Vendredi', hours: '08h00 - 18h00' },
  { day: 'Samedi', hours: '11h00 - 18h00' },
];

const heroWrapper = ref<HTMLDivElement | null>(null);
const hero = ref<HTMLDivElement | null>(null);
const heroImage = ref<HTMLImageElement | null>(null);
const overlay = ref<HTMLElement | null>(null);
const buttons = ref<HTMLElement | null>(null);
const timelineContainer = ref<HTMLElement | null>(null);
const timelineHeader = ref<HTMLElement | null>(null);
const timelineProgress = ref<HTMLElement | null>(null);

const dayRefs = ref<(Element | null)[]>([]);
const setDayRef = (el: any, index: number) => {
  dayRefs.value[index] = el;
};

let ctx: gsap.Context;

onMounted(() => {
  if (hero.value) {
    ctx = gsap.context(() => {
      const splitTitle = new SplitText(".hero-title", { type: "lines" });
      const splitDescription = SplitText.create(".hero-description", { type: "lines" });

      // === Entry animations (play once) ===
      const entryTl = gsap.timeline({
        scrollTrigger: {
          trigger: hero.value,
          start: "top 80%",
        },
      });

      entryTl.from(heroImage.value, {
        scale: 1.3,
        duration: 2,
        ease: "power2.out",
      });

      entryTl.from(splitTitle.lines, {
        opacity: 0,
        xPercent: 50,
        duration: 1.2,
        stagger: 0.1,
        ease: "power2.inOut",
      }, 0.2);

      entryTl.from(splitDescription.lines, {
        opacity: 0,
        yPercent: 30,
        duration: 1,
        stagger: 0.08,
        ease: "power2.out",
      }, 0.5);

      entryTl.from(buttons.value, {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power2.out",
      }, 0.7);

      // === Pinned scroll-driven timeline ===
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroWrapper.value,
          start: "top top",
          end: `+=${schedule.length * 300}`,
          pin: window.innerWidth > 1024 ? hero.value : false,
          scrub: 1,
        },
      });

      // Image slow zoom on scroll
      scrollTl.fromTo(heroImage.value, { scale: 1 }, {
        scale: 1.2,
        ease: "none",
      }, 0);

      // Timeline header fades in
      scrollTl.fromTo(timelineHeader.value, {
        opacity: 0,
        y: -20,
      }, {
        opacity: 1,
        y: 0,
        duration: 0.15,
        ease: "power2.out",
      }, 0);

      // Timeline container fades in
      scrollTl.fromTo(timelineContainer.value, {
        opacity: 0,
      }, {
        opacity: 1,
        duration: 0.1,
        ease: "none",
      }, 0);

      // Each day reveals sequentially
      const totalDays = schedule.length;
      const dayDuration = 1 / totalDays;

      dayRefs.value.forEach((dayEl, i) => {
        if (!dayEl) return;
        const dot = dayEl.querySelector('.timeline-dot');
        const content = dayEl.querySelector('.timeline-content');
        const startPos = i * dayDuration;

        // Day content slides in and glows
        scrollTl.fromTo(content, {
          opacity: 0,
          x: 30,
        }, {
          opacity: 1,
          x: 0,
          duration: dayDuration * 0.6,
          ease: "power2.out",
        }, startPos);

        // Dot lights up
        scrollTl.fromTo(dot, {
          scale: 0,
          backgroundColor: '#1e3a5f',
        }, {
          scale: 1,
          backgroundColor: '#3b82f6',
          boxShadow: '0 0 16px 4px rgba(59, 130, 246, 0.6)',
          duration: dayDuration * 0.4,
          ease: "back.out(2)",
        }, startPos);
      });

      // Progress line grows
      scrollTl.fromTo(timelineProgress.value, {
        scaleY: 0,
      }, {
        scaleY: 1,
        duration: 1,
        ease: "none",
      }, 0);

    }, hero.value);
  }
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>
