<template>
    <div class="">
        <label :for="title" class="flex items-center gap-2">
            <input type="checkbox" :name="title" :id="title" @change="onChange">
            <span class="text-gray-600 font-medium">{{ title }}</span>
        </label>
    </div>
</template>

<script setup>
const props = defineProps({
    title: {
        type: String,
        required: true
    }
});

const emit = defineEmits(
    ['check, unchecked']
);

const onChange = (event) => {
    if (event.target.checked) {
        emit('check');
    } else {
        emit('unchecked');
    }
} 
</script>
