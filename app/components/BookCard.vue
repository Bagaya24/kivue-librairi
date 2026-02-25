<template>
    <div class="flex flex-col gap-2">
        <div 
          class="rounded-lg shadow-xl w-56 h-80 bg-cover bg-center overflow-hidden hover:shadow-2xl transition-all duration-300" 
          :style="{ backgroundImage: `url(${imgPath})` }"
        />
        <div class="flex flex-col gap-0.5 mt-1">
          <p class="text-gray-800 font-semibold text-lg line-clamp-1">
              {{ title }}
          </p>
          <p class="text-gray-500 text-sm font-rotobo">
              {{ autor }}
          </p>
          <div class="flex flex-row items-center gap-1 mt-0.5">
            <div class="flex flex-row text-xs">
              <span v-for="n in range(rating)" :key="n">⭐</span>
            </div>
          </div>
          <p class="text-blue-900 font-bold font-rotobo text-xl mt-1">
              {{ price }}
          </p>
        </div>
    </div>
</template>


<script setup lang="ts">
interface Props {
    title:string;
    autor:string;
    rating: number;
    price: string;
    imgPath: string;
}
const props = defineProps<Props>();

function range(start: number, stop?: number, step: number = 1): number[] {
  // If only one argument is provided, it is treated as 'stop' and 'start' becomes 0
  if (stop === undefined) {
    stop = start;
    start = 0;
  }

  // Calculate the length of the array
  const length = (stop - start) / step;

  // Use Array.from to create the array with the desired sequence
  const result = Array.from({ length: length }, (_, i) => start + (i * step));
  return result;
}
</script>