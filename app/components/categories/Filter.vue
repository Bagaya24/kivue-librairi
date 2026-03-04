<template>
    <div class="catalog-filter">
        <!-- Filter header -->
        <div class="flex flex-row justify-between items-center">
            <h3 class="text-xl text-gray-600 font-medium font-roboto">
                Filter
            </h3>
            <Button title="clear all" bg-color="bg-blue-50" text-color="text-blue-600" />
        </div>

        <!-- Categories -->
        <div>
            <h3 class="text-lg text-gray-500 font-medium">
                CATEGORIES
            </h3>
            <CheckBox v-for="{ title, value } in categories" :key="value" :title="title" :value="value"
                v-model="selectedCategories" />
        </div>

        <!-- Prices -->
        <div>
            <h3 class="text-lg text-gray-500 font-medium">
                Prix
            </h3>
            <div class="flex gap-3">
                <Input placeholder="Min" type="number" v-model="min" />
                <Input placeholder="Max" type="number" v-model="max" />
            </div>
        </div>


        <!-- Author -->
        <ComboxBox title="Author" :data="authors" v-model="selectedAuthors" />
    </div>
</template>

<script setup lang="ts">

const categories = ref([
    { title: "Fiction", value: "fiction" },
    { title: "Non-Fiction", value: "non-fiction" },
    { title: "Science-Fiction", value: "science-fiction" },
    { title: "Fantasy", value: "fantasy" },
    { title: "Romance", value: "romance" },
    { title: "Thriller", value: "thriller" },
    { title: "Mystery", value: "mystery" },
    { title: "Horror", value: "horror" },
    { title: "Science-Fiction", value: "science-fiction" },
    { title: "Fantasy", value: "fantasy" },
    { title: "Romance", value: "romance" },
    { title: "Thriller", value: "thriller" },
    { title: "Mystery", value: "mystery" }
]);

const authors = ref([
    { label: "Author 1", value: "author-1" },
    { label: "Author 2", value: "author-2" },
    { label: "Author 3", value: "author-3" },
    { label: "Author 4", value: "author-4" },
    { label: "Author 5", value: "author-5" },
]);

const selectedCategories = ref<string[]>([]);
const selectedAuthors = ref<string[]>([]);
const max = ref<number>(0);
const min = ref<number>(0);


</script>

<style scoped>
.catalog-filter {
    width: 20%;
    height: 100vh;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 20px;


}
</style>