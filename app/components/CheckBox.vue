<template>
    <label
        class="flex items-center gap-3 cursor-pointer group py-1.5 px-1 rounded-lg hover:bg-slate-50 transition-colors duration-200"
        :for="id">
        <!-- Hidden Native Checkbox -->
        <input type="checkbox" :id="id" v-model="model" :value="value" class="sr-only" />

        <!-- Custom Checkbox -->
        <div class="w-5 h-5 border-2 rounded-md flex items-center justify-center transition-all duration-300" :class="[
            isChecked
                ? 'bg-blue-600 border-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.3)]'
                : 'bg-white border-slate-300 group-hover:border-blue-400'
        ]">
            <!-- Checkmark Icon -->
            <Transition enter-active-class="transition duration-300 ease-out"
                enter-from-class="scale-0 opacity-0 rotate-45" enter-to-class="scale-100 opacity-100 rotate-0"
                leave-active-class="transition duration-200 ease-in" leave-from-class="scale-100 opacity-100 rotate-0"
                leave-to-class="scale-0 opacity-0 rotate-45">
                <svg v-if="isChecked" class="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                </svg>
            </Transition>
        </div>

        <!-- Label Text -->
        <span class="text-sm font-medium transition-colors duration-300"
            :class="isChecked ? 'text-slate-900' : 'text-slate-500 group-hover:text-slate-700'">
            {{ title }}
        </span>
    </label>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
    title: string;
    modelValue?: boolean | any[];
    value?: any;
    id?: string;
}

const props = defineProps<Props>();
const emit = defineEmits(['update:modelValue', 'check', 'unchecked']);

// Unique ID for the label/input connection
const id = props.id || `checkbox-${Math.random().toString(36).slice(2, 9)}`;

// Computed model for v-model support
const model = computed({
    get() {
        return props.modelValue;
    },
    set(value) {
        emit('update:modelValue', value);
    }
});

const isChecked = computed(() => {
    if (Array.isArray(props.modelValue)) {
        return props.modelValue.includes(props.value);
    }
    return props.modelValue === true;
});
</script>

<style scoped>
@import "tailwindcss";

/* Optional: additive focus style for keyboard navigation */
input:focus-visible+div {
    @apply ring-4 ring-blue-100 border-blue-500;
}
</style>
