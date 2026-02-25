<template>
    <div class="flex flex-col justify-center items-center gap-4 overflow-hidden rounded-xl h-36 w-36 bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer group">
        <component :is="icon" class="w-8 h-8 text-blue-700 group-hover:scale-110 transition-transform" />
        <p class="text-lg text-gray-800 font-semibold">
            {{ rayon }}
        </p>
    </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue';

interface Props {
    rayon: string;
    icon: Component;
};
const props = defineProps<Props>();
</script>
