<template>
    <div class="container-book bg-blue-50">
        <!-- Path -->
        <div class="mt-40"></div>

        <!-- Book -->
        <div class="flex flex-row w-full p-8 gap-8">
            <!-- Picture -->
            <div class="bg-white w-4/10 h-200 rounded-2xl shadow-xl flex justify-center items-center">
                <img :src="livre?.imgPath" :alt="livre?.title" class="w-10/12 h-10/12 rounded-lg shadow-xl" />
            </div>

            <!-- Info -->
            <div class="w-6/10 gap-8 flex flex-col">
                <h3 class="bg-blue-300/50 p-2 rounded-full text-lg font-semibold text-blue-500 w-30 text-center">In
                    stock</h3>
                <h1 class="text-5xl font-bold text-gray-700">
                    {{ livre?.title }}
                </h1>
                <h2 class="text-xl text-gray-500">by <span class="text-blue-600 font-semibold font-rotobo">{{
                    livre?.autor }}</span></h2>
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
                        <Input type="number" v-model="nombre" />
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


        <div class="flex flex-row w-full gap-8 p-8">

            <div class="flex flex-col w-8/12 gap-8">
                <!-- About -->
                <div class="flex flex-col gap-2">
                    <h2 class="text-3xl font-semibold text-blue-700">
                        À propos du livre
                    </h2>
                    <p class="text-lg text-gray-600 font-rotobo text-justify">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Assumenda deserunt perspiciatis delectus rem est itaque
                        sit corrupti praesentium eligendi obcaecati eum at sint
                        sunt reiciendis inventore, dicta nam pariatur laborum?
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Maxime earum eius ipsum cupiditate, asperiores unde magnam?
                        Fugit quod nulla blanditiis harum et corporis totam, molestiae
                        assumenda nostrum ea. Quisquam, dolorem!
                    </p>
                </div>

                <!-- Technical information -->
                <div class="flex flex-col gap-2">
                    <h2 class="text-3xl font-semibold text-blue-700">
                        Information technique
                    </h2>
                    <div class="flex flex-row gap-8 w-full">
                        <div class="w-1/2 flex flex-col gap-4">
                            <div class="flex justify-between">
                                <p class="text-gray-400 text-lg">Auteur</p>
                                <p class="text-gray-600 text-lg">{{ livre?.autor }}</p>
                            </div>
                            <div class="flex justify-between">
                                <p class="text-gray-400 text-lg">Langue</p>
                                <p class="text-gray-600 text-lg">Français</p>
                            </div>
                            <div class="flex justify-between">
                                <p class="text-gray-400 text-lg">Nombre de pages</p>
                                <p class="text-gray-600 text-lg">250</p>
                            </div>
                        </div>
                        <div class="w-1/2 flex flex-col gap-4">
                            <div class="flex justify-between">
                                <p class="text-gray-400 text-lg">Date de la publication</p>
                                <p class="text-gray-600 text-lg">2022</p>
                            </div>
                            <div class="flex justify-between">
                                <p class="text-gray-400 text-lg">ISBN</p>
                                <p class="text-gray-600 text-lg">94-242-582</p>
                            </div>
                            <div class="flex justify-between">
                                <p class="text-gray-400 text-lg">Dimensions</p>
                                <p class="text-gray-600 text-lg">4.1 x 6.1 x 1 inches</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Testimonials -->
            <div class="flex flex-col w-4/12 bg-white shadow-xl gap-6 rounded-xl p-6">
                <div class="flex flex-col gap-4 justify-center items-center border-b border-gray-200 ">
                    <h1 class="text-6xl font-bold text-700">
                        3
                    </h1>
                    <h2 class="text-2xl">
                        ⭐⭐⭐
                    </h2>
                    <p class="text-sm text-gray-400">
                        Avis de 38 lecteurs
                    </p>
                </div>
                <!-- Reviews -->
                <div>
                    <div class="flex flex-col gap-2 border-b border-b-gray-200 ">
                        <div class="flex gap-4">
                            <div class="w-10 h-10 rounded-full bg-amber-100 flex justify-center items-center">
                                <p>A</p>

                            </div>
                            <div>
                                <p>Ampoza</p>
                                <p>⭐⭐⭐⭐⭐</p>
                            </div>
                        </div>

                        <p class="text-sm text-gray-500">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                            Assumenda deserunt perspiciatis delectus rem est itaque
                            sit corrupti praesentium eligendi

                        </p>

                    </div>
                </div>
                <div>
                    <div class="flex flex-col gap-2 border-b border-b-gray-200 ">
                        <div class="flex gap-4">
                            <div class="w-10 h-10 rounded-full bg-amber-100 flex justify-center items-center">
                                <p>B</p>
                            </div>
                            <div>
                                <p>Bwende</p>
                                <p>⭐⭐</p>
                            </div>
                        </div>

                        <p class="text-sm text-gray-500">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                            Assumenda deserunt perspiciatis delectus rem est itaque
                            sit corrupti praesentium eligendi obcaecati eum at sint
                        </p>

                    </div>
                </div>

                <div class="flex items-center justify-center w-full">
                    <Button title="Voir plus" bg-color="bg-white" text-color="text-blue-400" />
                </div>

            </div>



        </div>

        <!-- Similar books -->
        <div class="p-8">
            <div class="flex justify-between">
                <h2>Livres similaires</h2>
                <div class="flex gap-2">
                    <Button title="<" :disabled="!hasPrev" @click="page--" />
                    <Button title=">" :disabled="!hasNext" @click="page++" />
                </div>
            </div>

            <div class="flex gap-6 p-8">
                <BookCard v-for="livre in paginatedBooks" :key="livre.title" :title="livre.title" :autor="livre.autor"
                    :rating="livre.rating" :price="livre.price" :img-path="livre.imgPath" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ArrowLeftIcon, ArrowRightIcon, ShoppingBagIcon } from "@heroicons/vue/24/outline";

const nombre = ref<number>(0);
const route = useRoute();
const id = route.params.id;
const livre = livres.find((livre) => livre.title.replace(/\s+/g, "-") === id);

const page = ref<number>(0);
const booksPerPage = ref<number>(7);

const starIndex = computed(() => page.value * booksPerPage.value);
const paginatedBooks = computed(() => livres.slice(starIndex.value, starIndex.value + booksPerPage.value));
const hasPrev = computed(() => page.value > 0);
const hasNext = computed(() => starIndex.value + booksPerPage.value < livres.length);

</script>

<style scoped>
.container-book {
    width: 100%;
    height: 100%;
    overflow-y: auto;
}
</style>
