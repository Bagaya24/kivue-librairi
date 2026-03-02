<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout />
    <NuxtPage />
    <Footer />
  </div>
</template>

<script setup lang="ts">

useSeoMeta({
  ogTitle: "Kivu Librairie",
  ogDescription: "Votre destination literaire au coeur de Goma. Decouvrez une sélection soigneusement choisie d'ouvrage locaux et internationaux, de la literature classique aux derniers nouveautées.",
  ogImage: "/librairi_2.jpg",
  ogUrl: "https://kivu-librairie.vercel.app",
  ogType: "website",
  ogSiteName: "Kivu Librairie",
  twitterCard: "summary_large_image",
  twitterTitle: "Kivu Librairie",
  twitterDescription: "Votre destination literaire au coeur de Goma. Decouvrez une sélection soigneusement choisie d'ouvrage locaux et internationaux, de la literature classique aux derniers nouveautées.",
  twitterImage: "/librairi_2.jpg",
  twitterSite: "@kivu-librairie",
  twitterCreator: "@kivu-librairie",
})
</script>
