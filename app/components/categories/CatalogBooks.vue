<template>
    <div class="catalog-books">
        <!-- Title -->
        <div>
            <h3>Nos livres</h3>
            <p>Affichage de {{ starIndex + 1 }} à {{ Math.min(starIndex + booksPerPage, livres.length) }} sur {{
                livres.length }} livres</p>
        </div>
        <!-- Books -->
        <div class="grid grid-cols-4 gap-4 p-4 overflow-y-auto">
            <div class="col-span-1 mb-2" v-for="livre in paginatedBooks" :key="livre.title">
                <BookCard :title="livre.title" :autor="livre.autor" :rating="livre.rating" :price="livre.price"
                    :img-path="livre.imgPath" />
            </div>
        </div>

        <!-- Pagination -->

        <div class="flex justify-between mt-4">
            <Button title="Précedent" :disabled="!hasPrev" @click="page--" />
            <p class="text-lg text-blue-600 font-semibold">{{ page + 1 }}</p>
            <Button title="Suivant" :disabled="!hasNext" @click="page++" />
        </div>
    </div>
</template>

<script setup lang="ts">




const page = ref<number>(0);
const booksPerPage = ref<number>(12);

const starIndex = computed(() => page.value * booksPerPage.value);
const paginatedBooks = computed(() => livres.slice(starIndex.value, starIndex.value + booksPerPage.value));
const hasPrev = computed(() => page.value > 0);
const hasNext = computed(() => starIndex.value + booksPerPage.value < livres.length);

</script>

<style scoped>
.catalog-books {
    width: 80%;
    height: 100vh;
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px;
}
</style>
