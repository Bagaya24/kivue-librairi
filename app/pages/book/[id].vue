<template>
  <div class="container-book bg-blue-50">
    <!-- Path -->
    <div class="mt-40"></div>

    <!-- Book -->
    <div class="flex flex-rows w-full p-8 gap-8">
      <!-- Picture -->
      <div
        class="bg-white w-4/10 h-200 rounded-2xl shadow-xl flex justify-center items-center"
      >
        <img
          :src="livre?.imgPath"
          :alt="livre?.title"
          class="w-10/12 h-10/12 rounded-lg shadow-xl"
        />
      </div>

      <!-- Info -->
      <div class="w-6/10 gap-8 flex flex-col">
        <h3 class="bg-blue-300/50 p-2 rounded-full text-lg font-semibold text-blue-500 w-30 text-center">In stock</h3>
        <h1 class="text-5xl font-bold text-gray-700">
          {{ livre?.title }}
        </h1>
        <h2 class="text-xl text-gray-500">by <span class="text-blue-600 font-semibold font-rotobo">{{ livre?.autor }}</span></h2>
        <h3 class="text-2xl text-gray-500">⭐⭐⭐⭐ <span class="text-lg">4(83 avis)</span></h3>
        <h2 class="text-4xl text-gray-700 font-semibold font-rotobo">{{ livre?.price }}</h2>
        <p class="text-lg text-gray-600 font-rotobo">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi,
          debitis, voluptatum incidunt nisi optio aliquid, alias reiciendis
          mollitia illo et adipisci numquam? Nostrum, fugiat. Odio officiis
          quibusdam nulla omnis! Quo.
        </p>

        <div class="flex gap-4">
          <div class="w-1/5">
            <Input type="number" v-model="nombre"/>
          </div>
          <div class="w-5/4">
            <Button title="Reserver">
              <template #icon>
                <ShoppingBagIcon class="w-5 h-6" />
              </template>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ShoppingBagIcon } from "@heroicons/vue/24/outline";

const nombre = ref<number>(0);
const route = useRoute();
const id = route.params.id;
const livre = livres.find((livre) => livre.title.replace(/\s+/g, "-") === id);
</script>

<style scoped>
.container-book {
  width: 100%;
  height: 100%;
  overflow-y: auto;
}
</style>
