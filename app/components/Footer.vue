<script setup lang="ts">
import { MapPinIcon } from '@heroicons/vue/24/solid';

</script>

<template>
    <div class="flex flex-col gap-8 p-8 border-t border-t-gray-300 mt-8">
        <div class="flex justify-between">
            <div class="flex flex-col gap-4">
                <p class="text-4xl font-bold text-blue-700 font-rotobo">
                    Kivu Librairi
                </p>
                <p class="text-gray-600 text-sm">
                    Le plus grand librairi du Nord kivu. Partager le savoir,
                    cultiver l'ésprit, bâtir l'avenir à Goma.
                </p>
            </div>
            <div class="flex flex-col gap-4">
                <p class="text-gray-700 font-semibold text-3xl">
                    Boutique
                </p>
                <p class="text-gray-600 ">
                    Bestsellers
                </p>
                <p class="text-gray-600 ">
                    Ateurs Locaux
                </p>
                <p class="text-gray-600 ">
                    Manuels scolaire
                </p>
                <p class="text-gray-600 ">
                    Finance
                </p>
                <p class="text-gray-600 ">
                    Magazin
                </p>
            </div>

            <div class="flex flex-col gap-4">
                <p class="text-gray-800 font-semibold text-3xl">
                    Services
                </p class="text-gray-600">
                <p>
                    Contactez nous
                </p>
                <p class="text-gray-600">
                    Ouvert du Lundi-Samedi
                </p>
                <p class="text-gray-600">
                    Heure d'ouverture
                </p>
            </div>

            <div class="flex flex-col gap-4">
                <p class="text-gray-800 font-semibold text-3xl">
                    Nos adresses
                </p>
                <div class="flex flex-col">
                    <div class="flex ">
                        <MapPinIcon class="w-6 h-6 text-blue-800" />
                        <p class="text-gray-800 font-semibold">
                            Goma
                        </p>
                    </div>
                    <p class="text-xs text-gray-400">
                        Q.Les volcans
                    </p>
                </div>
                <p>
                    +243 99 048 4562
                </p>
            </div>
        </div>
        <div class="flex justify-between items-center pt-8 border-t border-t-gray-300">
            <p>
                @{{ new Date().getFullYear() }}
            </p>
            <p>
                confidentialités
            </p>
        </div>

    </div>
</template>