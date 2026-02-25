<template>
  <section class="bg-black text-white py-32">
    <div class="max-w-7xl mx-auto px-8">

      <!-- Title -->
      <div class="mb-20">
        <h2 class="text-3xl md:text-4xl font-light">
          Meilleures ventes
        </h2>
        <div class="w-16 h-px bg-white mt-4"></div>
      </div>

      <!-- Layout -->
      <div class="grid md:grid-cols-2 gap-16 items-center">

        <!-- Featured Book -->
        <div class="group cursor-pointer">
          <div class="overflow-hidden">
            <img
              src="/images/livre_afrique.jpg"
              class="w-full  h-150 object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          <h3 class="mt-8 text-2xl font-light">
            L’Ombre des Pensées
          </h3>
          <p class="text-gray-400 mt-2">
            Marie Laurent
          </p>
          <p class="mt-4 text-lg">
            32 €
          </p>
        </div>

        <!-- Secondary Books -->
        <div class="space-y-16">

          <div class="group cursor-pointer flex gap-8 items-center">
            <div class="overflow-hidden w-40">
              <img
                src="/images/livre_harry.jpg"
                class="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div>
              <h3 class="text-lg font-light">
                Échos du Futur
              </h3>
              <p class="text-gray-400 text-sm mt-2">
                Thomas Vidal
              </p>
              <p class="mt-3 text-sm">
                26 €
              </p>
            </div>
          </div>

          <div class="group cursor-pointer flex gap-8 items-center">
            <div class="overflow-hidden w-40">
              <img
                src="/images/livre_milk.jpg"
                class="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div>
              <h3 class="text-lg font-light">
                Minimalisme Intérieur
              </h3>
              <p class="text-gray-400 text-sm mt-2">
                Clara Simon
              </p>
              <p class="mt-3 text-sm">
                29 €
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  </section>
</template>