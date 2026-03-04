<template>
    <nav class="flex fixed justify-between items-center md:p-4 p-1 bg-blue-50 shadow-2xl lg:gap-32 z-10 w-full">
        <NuxtLink class="flex flex-col" to="/">
            <span class="md:text-2xl text-lg font-bold text-blue-500">
                Kivu
            </span>
            <span class="md:text-xl text-sm font-semibold text-blue-300 uppercase">
                librairie
            </span>
        </NuxtLink>
        <form @submit.prevent="submit">
            <Input placeholder="Rechercher un livre, auteur,..." v-model="recherche" :error="error">
            <template #icon>
                <MagnifyingGlassIcon class="w-5 h-5" />
            </template>
            </Input>
        </form>

        <Button to="/" title="Connexion" />

    </nav>
</template>

<script setup lang="ts">
import { MagnifyingGlassIcon } from "@heroicons/vue/24/outline";
const recherche = ref<string>('');
const error = ref<string | null>(null);
const submit = () => {
    error.value = null
    if (!recherche.value) {
        error.value = "Ce champ est requis"
        console.log(error.value)
    };
}

</script>