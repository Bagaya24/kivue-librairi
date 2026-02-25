<template>
  <div class="flex flex-col w-full gap-2">
    <!-- Label -->
    <label v-if="label" :for="uuid" class="text-sm font-medium text-gray-700" :class="error && 'text-red-600!'">
      {{ label }}
    </label>

    <div class="relative flex items-center group">
      <!-- Icon/Logo Slot -->
      <div v-if="$slots.icon" class="absolute left-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-500 transition-colors">
        <slot name="icon"></slot>
      </div>

      <!-- Input Field -->
      <template v-if="multiline">
        <textarea
          :id="uuid"
          :value="modelValue"
          :placeholder="placeholder"
          :rows="rows"
          @input="onInput"
          class="w-full md:pr-4 pr-2 md:py-3 py-1 bg-white border rounded-xl outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 placeholder:text-gray-400"
          :class="[
            $slots.icon ? 'pl-10' : 'md:pl-4 pl-2',
            error ? 'border-red-600' : 'border-gray-200'
          ]"
        ></textarea>
      </template>

      <template v-else>
        <input
          :id="uuid"
          :type="type"
          :value="modelValue"
          :placeholder="placeholder"
          @input="onInput"
          class="w-full md:pr-4 pr-2 md:py-3 py-1 bg-white border rounded-xl outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 placeholder:text-gray-400"
          :class="[
            $slots.icon ? 'pl-10' : 'md:pl-4 pl-2',
            error ? 'border-red-600' : 'border-gray-200'
          ]"
        />
      </template>
    </div>

    <!-- Error Message -->
    <p v-if="error" class="text-xs font-medium text-red-600">
      {{ error }}
    </p>
  </div>
</template>


<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  modelValue?: string | number;
  label?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'tel' | 'number';
  multiline?: boolean;
  rows?: number | string;
  error?:string | null;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  label: '',
  placeholder: '',
  type: 'text',
  multiline: false,
  rows: 4,
  error:''
});

const emit = defineEmits(['update:modelValue']);

// Simple random ID for accessibility
const uuid = computed(() => `input-${Math.random().toString(36).slice(2, 9)}`);

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement | HTMLTextAreaElement;
  emit('update:modelValue', target.value);
};
</script>

<style scoped>
/* Optional: specific styles for number input arrows removal if desired */
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
input[type=number] {
  -moz-appearance: textfield;
}
</style>