<template>
    <template v-if="to">
        <NuxtLink class="button" :class="`${bgColor} ${textColor} ${tailwingClass && tailwingClass}`" :to="to">
            <span>
                {{ title }}
            </span>
        </NuxtLink>
    </template>
    <template v-else>
        <button class="button" :class="`${bgColor} ${textColor} ${tailwingClass && tailwingClass}`">
            {{ title }}
        </button>
    </template>
</template>

<script setup lang="ts">
    interface ClassButtonProps{
        bgColor?: string;
        textColor?:string;
        tailwingClass?: string;
        to?: string | null;
        title: string;
    };

    const props = withDefaults(defineProps<ClassButtonProps>(), {
        bgColor: "bg-blue-500",
        textColor: "text-white",
        to: null
        
    });
</script>
 
<style scoped>
@import "tailwindcss";

.button {
    @apply md:px-3 px-1 md:py-2 py-0.5 md:text-lg text-sm font-normal md:rounded-xl rounded-lg cursor-pointer transition delay-150 duration-300 ease-in-out hover:-translate-y-1;
}
</style>