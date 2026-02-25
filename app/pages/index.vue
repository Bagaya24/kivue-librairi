<template>

  <div class="flex flex-col gap-12 w-full">
    <!-- Hero section -->
    <div class="w-full relative inset-x-0 bg-cover bg-center bg-[url(/librairi_2.jpg)] h-200">
      <div class="absolute  h-full w-full bg-linear-to-tr  from-blue-950/90 to-black/10">
      </div>
      <div class="absolute h-1/2 w-1/2 top-16 flex justify-center items-center pl-8">
        <div class="w-3/4 h-3/4 flex flex-col gap-4">
          <p class="bg-blue-950/80 border-2 border-blue-800 rounded-full py-2 px-4 text-gray-50 font-medium w-1/3">
            Ouvert du lundi-samedi
          </p>
          <p class="text-[100px] font-black text-gray-50 flex flex-col leading-tight">
            <span>
              Éveillez votre
            </span>
            <span>
              <span class="text-blue-700">ésprit</span> au kivu.
            </span>
          </p>
          <p class="text-gray-100 text-xl font-light tracking-wide font-rotobo ">
            Votre destination literaire au coeur de Goma. Decouvrez une sélection soigneusement choisie d'ouvrage locaux
            et internationaux
            , de la literature classique aux derniers nouveautées.
          </p>

          <div class="flex flex-row gap-4">
            <Button title="Découvrir les nouveautées →" bg-color="bg-blue-700"
              tailwing-class="shadow-lg hover:shadow-xl shadow-blue-700/50" to="/" />
            <Button title="Nos catégorie" bg-color="bg-gray-400/30"
              tailwing-class="border-1 border-gray-300 shadow-lg hover:shadow-2xl hover:bg-gray-400/40 " to="/" />
          </div>
        </div>

      </div>
    </div>

    <!-- Nouveau livres -->
    <div class="flex justify-center w-full">
      <div class="flex w-9/12 flex-col">
        <div class="flex flex-col border-b border-gray-200 pb-4 mb-4">
          <p class="text-3xl font-semibold text-gray-800">
            Derniers arrivages
          </p>
          <div class="flex justify-between mt-2">
            <p class="text-gray-500 font-light text-lg">
              Fraîchement arriver
            </p>
            <NuxtLink>
              <span class="flex items-center text-blue-700 font-medium hover:underline ">
                voir tout
                <ArrowLongRightIcon class="w-12 h-4" />
              </span>
            </NuxtLink>
          </div>

        </div>

        <div class="flex justify-between">

          <BookCard v-for="livre in livres" :key="livre.title" :title="livre.title" :autor="livre.autor"
            :rating="livre.rating" :price="livre.price" :img-path="livre.imgPath" />

        </div>


      </div>
    </div>

    <!-- Livre du moment -->

    <div class="flex justify-center items-center h-180 bg-blue-50 w-full">
      <div class="w-9/12 h-10/12 rounded-2xl overflow-hidden shadow-2xl bg-neutral-50 flex flex-row">
        <!-- Image du livre -->
        <div class="w-5/12 bg-cover bg-cen bg-[url(/livre_afrique.jpg)]">

        </div>
        <!-- Information du livre -->
        <div class="w-7/12 h-full flex items-center justify-center">
          <div class="w-8/12 h-8/12  flex flex-col gap-6">

            <p class="text-lg font-semibold text-blue-800">
              — Coup de coeur du moment
            </p>
            <p class="text-4xl font-bold text-gray-800 font-rotobo">
              Histoire general de l'Afrique
            </p>
            <div class="flex flex-row gap-8">
              <p class="text-xl">
                ⭐⭐⭐⭐⭐
              </p>
              <p class="text-lg text-gray-400/60 font-semibold">
                J.KI-ZERBO
              </p>
            </div>

            <p class="border-l-4 border-l-blue-900 pl-4 text-lg text-gray-600 line-clamp-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore quis sit voluptatibus
              saepe pariatur dicta ipsum voluptates aperiam eum itaque inventore, dolor magni? Animi
              inventore accusamus ipsam beatae, maxime soluta.
            </p>
            <div class="flex flex-row gap-8 items-center">
              <p class="text-4xl font-bold text-blue-800 font-rotobo">
                31.0$
              </p>
              <Button title="Passer la commande" />
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Nos rayons -->
    <div class="flex justify-center items-center flex-col gap-4 w-full">

      <p class="text-6xl font-bold text-gray-800 font-rotobo">
        Nos Rayons
      </p>
      <p class="text-lg font-medium text-gray-500 mb-8">
        De la littérature africaine aux sciences techniques, explorez notre vaste collection.
      </p>

      <div class="w-11/12 flex justify-between">
        <RayonsCard v-for="rayon in rayons" :key="rayon.rayon" :rayon="rayon.rayon" :icon="rayon.icon" />
      </div>
    </div>

    

  </div>
</template>

<script setup lang="ts">
import { ArrowLongRightIcon, GlobeEuropeAfricaIcon, AcademicCapIcon, LifebuoyIcon, BookOpenIcon, PaintBrushIcon, SparklesIcon } from '@heroicons/vue/16/solid';

const livres = ref([
  { title: "Le pepit prince", autor: "Antoine", rating: 4, price: "20.0$", imgPath: "/livre_petit_prince.jpg" },
  { title: "Harry potter", autor: "Jackeline", rating: 4, price: "70.0$", imgPath: "/livre_harry.jpg" },
  { title: "I'm not a negro", autor: "Lee", rating: 3, price: "15.0$", imgPath: "/livre_negro.jpg" },
  { title: "Le petit robert", autor: "Robert", rating: 5, price: "30.0$", imgPath: "/livre_robert.jpg" },
  { title: "Milk and honey", autor: "Rupi Kaur", rating: 4, price: "25.0$", imgPath: "/livre_milk.jpg" },
]);

const rayons = ref([
  { icon: GlobeEuropeAfricaIcon, rayon: "Afrique" },
  { icon: LifebuoyIcon, rayon: "Histoire" },
  { icon: AcademicCapIcon, rayon: "Scolaire" },
  { icon: BookOpenIcon, rayon: "BD" },
  { icon: SparklesIcon, rayon: "Philo" },
  { icon: PaintBrushIcon, rayon: "Arts" },
])
</script>