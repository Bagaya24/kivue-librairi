<template>
    <div class="catalog-container">
        <div class="catalog-filter bg-blue-50">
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
                <CheckBox v-for="category in categories" :key="category.title" :title="category.title"
                    @check="addCategory(category.title)" @unchecked="removeCategory(category.title)" />
            </div>

            <!-- Prices -->
            <div class="flex gap-3">
                <input type="number" placeholder="Min" class="w-full border border-gray-300 rounded-md p-2"
                    v-model="max">
                <input type="number" placeholder="Max" class="w-full border border-gray-300 rounded-md p-2"
                    v-model="min">
            </div>
        </div>
        <div class="catalog-books">

        </div>
    </div>
</template>

<script setup lang="ts">

const categories = ref([
    { title: "Fiction" },
    { title: "Non-Fiction" },
    { title: "Science-Fiction" },
    { title: "Fantasy" },
    { title: "Romance" },
    { title: "Thriller" },
    { title: "Mystery" },
    { title: "Horror" },
    { title: "Science-Fiction" },
    { title: "Fantasy" },
    { title: "Romance" },
    { title: "Thriller" },
    { title: "Mystery" },
    { title: "Horror" },
]);

const selectedCategories = ref<string[]>([]);
const max = ref<number>(0);
const min = ref<number>(0);

const addCategory = (category: string) => {
    selectedCategories.value.push(category);
}

const removeCategory = (category: string) => {
    selectedCategories.value = selectedCategories.value.filter((cat) => cat !== category);
}
</script>

<style scoped>
.catalog-container {
    width: 100%;
    height: 100%;
    padding: 100px 0;
    display: flex;
    flex-direction: row;

}

.catalog-filter {
    width: 20%;
    height: 100vh;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 20px;


}

.catalog-books {
    width: 80%;
    height: 100vh;

}
</style>