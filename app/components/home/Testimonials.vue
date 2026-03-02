<template>
  <section class="testimonials-section" ref="section">
    <!-- Header -->
    <div class="testimonials-header" ref="headerEl">
      <div class="testimonials-label">
        <span class="label-line"></span>
        <span class="label-text">Témoignages</span>
      </div>
      <h2 class="testimonials-title">
        Ce que nos lecteurs <em>disent</em>
      </h2>
      <p class="testimonials-subtitle">
        Découvrez les 10 derniers avis de notre incroyable communauté.
      </p>
    </div>

    <!-- Pinned Horizontal Track -->
    <div class="testimonials-track-wrapper" ref="trackWrapper">
      <div class="testimonials-track" ref="track">
        <div v-for="(testi, index) in limitedTestimonials" :key="testi.id" class="testimonial-card"
          :class="`theme-${(index % 4) + 1}`">
          <div class="quote-icon">❝</div>
          <p class="testi-text">{{ testi.text }}</p>
          <div class="testi-author-info">
            <div class="testi-avatar">{{ testi.name.charAt(0) }}</div>
            <div class="testi-meta">
              <h4 class="testi-name">{{ testi.name }}</h4>
              <p class="testi-role">{{ testi.role }}</p>
            </div>
            <div class="testi-rating">
              <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= testi.rating }">★</span>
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

interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
}

const allTestimonials: Testimonial[] = [
  { id: 1, name: "Sophie M.", role: "Étudiante en lettres", text: "Une sélection incroyable de livres ! J'ai pu trouver des ouvrages très rares pour ma thèse. L'ambiance de la librairie est juste parfaite pour se concentrer.", rating: 5 },
  { id: 2, name: "Marc K.", role: "Professeur", text: "Le rayon Philosophie est extrêmement bien fourni. L'équipe est passionnée et toujours de bon conseil. C'est mon repère culturel à Goma.", rating: 5 },
  { id: 3, name: "Amina L.", role: "Mère de famille", text: "J'y achète toutes les bandes dessinées pour mes enfants. Ils adorent l'endroit, et moi j'apprécie la variété des choix et les nouveautés fréquentes.", rating: 4 },
  { id: 4, name: "David N.", role: "Écrivain", text: "Un lieu qui respire la passion de la lecture. Les rencontres littéraires organisées ici m'ont permis de découvrir de nombreux auteurs africains.", rating: 5 },
  { id: 5, name: "Chloé D.", role: "Artiste", text: "Le rayon Arts est magique. J'ai trouvé des monographies d'artistes contemporains que je cherchais depuis des mois. Bravo !", rating: 5 },
  { id: 6, name: "Julien R.", role: "Lecteur avide", text: "Accueil chaleureux, déco sublime, et surtout des recommandations de livres qui tapent toujours juste. Je repars toujours avec plus de livres que prévu...", rating: 4 },
  { id: 7, name: "Béa T.", role: "Étudiante", text: "Pratique pour les manuels scolaires ! Les rayons sont bien ordonnés, c'est facile de s'y retrouver. Et le service client est top.", rating: 5 },
  { id: 8, name: "Hassan B.", role: "Entrepreneur", text: "J'apprécie énormément la section Histoire. Les ouvrages sur l'histoire de l'Afrique et du commerce mondial y sont d'une grande qualité.", rating: 5 },
  { id: 9, name: "Elise C.", role: "Blogueuse littéraire", text: "Mon endroit favori pour découvrir les dernières nouveautés. Les livres sont impeccablement présentés, donnant envie de tous les dévorer.", rating: 5 },
  { id: 10, name: "Paul O.", role: "Photographe", text: "La lumière, l'odeur du papier, et cette sélection d'ouvrages pointus font de cette librairie une perle rare au cœur du Kivu.", rating: 5 },
  { id: 11, name: "Non affiché", role: "...", text: "Ce message ne devrait pas s'afficher car on limite aux 10 derniers.", rating: 3 }
];

const { isMobile, isTablet } = useDevice();

// N'afficher que les 10 derniers (ou premiers, selon la logique)
const limitedTestimonials = computed(() => {
  if (isMobile) {
    return allTestimonials.slice(0, 5);
  }
  else if (isTablet) {
    return allTestimonials.slice(0, 7);
  }
  return allTestimonials.slice(0, 10);
});

const section = ref<HTMLElement | null>(null);
const headerEl = ref<HTMLElement | null>(null);
const trackWrapper = ref<HTMLElement | null>(null);
const track = ref<HTMLElement | null>(null);

let ctx: gsap.Context;

onMounted(() => {
  if (!section.value || !track.value || !trackWrapper.value) return;



  ctx = gsap.context(() => {
    // Header reveal
    gsap.from(headerEl.value, {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: section.value,
        start: "top 80%",
      },
    });

    // Horizontal scroll calculation
    const trackWidth = track.value!.scrollWidth;
    const scrollDistance = trackWidth - window.innerWidth + 200; // Additional offset for padding

    // Pin & Scroll timeline
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: section.value,
        start: "top top", // pinned exactly at the top
        end: () => `+=${scrollDistance}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      },
    });

    scrollTl.to(track.value, {
      x: -scrollDistance,
      ease: "none",
    });

    // Animate cards on enter individually
    const cards = gsap.utils.toArray('.testimonial-card') as HTMLElement[];
    cards.forEach((card, i) => {
      gsap.from(card, {
        opacity: 0,
        y: 60,
        rotate: 4,
        scale: 0.9,
        duration: 1,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: card,
          containerAnimation: scrollTl, // Works with the pinned horizontal scroll
          start: "left 85%",
          toggleActions: "play none none reverse",
        }
      });
    });

  }, section.value);
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>
