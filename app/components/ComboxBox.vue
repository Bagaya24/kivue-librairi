<template>
    <div class="relative w-full" ref="container">
        <label class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 block px-1">
            {{ title }}
        </label>

        <!-- Trigger Button -->
        <div @click="toggleDropdown"
            class="w-full flex flex-wrap items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-blue-400 hover:shadow-md transition-all duration-300 cursor-pointer group"
            :class="{ 'ring-2 ring-blue-100 border-blue-500 shadow-md': isOpen, 'border-red-400': error }">
            <!-- Multi-select Tags -->
            <template v-if="multiple && Array.isArray(selectedItems) && selectedItems.length > 0">
                <div v-for="item in selectedItems" :key="item.value"
                    class="flex items-center gap-1.5 px-2 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg animate-in zoom-in duration-200"
                    @click.stop>
                    <span>{{ item.label }}</span>
                    <button type="button" @click.stop="removeItem(item)"
                        class="hover:bg-blue-100 rounded p-0.5 transition-colors">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                            <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </template>

            <!-- Single Selection or Placeholder -->
            <span v-else class="text-sm font-medium truncate flex-1"
                :class="displayValue ? 'text-slate-900' : 'text-slate-400'">
                {{ displayValue || 'Select ' + title }}
            </span>

            <svg class="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-transform duration-300 ml-auto"
                :class="{ 'rotate-180': isOpen }" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2">
                <path d="m6 9 6 6 6-6" />
            </svg>
        </div>

        <!-- Dropdown Panel -->
        <Transition enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 translate-y-2 scale-95" enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-150 ease-in" leave-from-class="opacity-100 translate-y-0 scale-100"
            leave-to-class="opacity-0 translate-y-2 scale-95">
            <div v-if="isOpen"
                class="absolute z-50 w-full mt-2 bg-white/80 backdrop-blur-xl border border-slate-200 rounded-2xl shadow-2xl overflow-hidden origin-top">
                <!-- Search Input -->
                <div class="p-2 border-b border-slate-100 sticky top-0 bg-white/50">
                    <div class="relative">
                        <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.3-4.3" />
                        </svg>
                        <input v-model="searchQuery" type="text" placeholder="Search..."
                            class="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-blue-100 placeholder-slate-400"
                            @click.stop />
                    </div>
                </div>

                <!-- Options List -->
                <div class="max-h-60 overflow-y-auto py-1 custom-scrollbar">
                    <button v-for="item in filteredData" :key="item.value" type="button" @click="selectItem(item)"
                        class="w-full flex items-center px-4 py-2.5 text-sm font-medium transition-colors hover:bg-blue-50 group"
                        :class="isItemSelected(item) ? 'text-blue-600 bg-blue-50/50' : 'text-slate-700'">
                        <!-- Checkbox for multi-select -->
                        <div v-if="multiple"
                            class="w-4 h-4 border rounded mr-3 flex items-center justify-center transition-colors"
                            :class="isItemSelected(item) ? 'bg-blue-500 border-blue-500' : 'border-slate-300 bg-white'">
                            <svg v-if="isItemSelected(item)" class="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="4">
                                <path d="M20 6 9 17l-5-5" />
                            </svg>
                        </div>

                        <span class="flex-1 text-left">{{ item.label }}</span>

                        <svg v-if="!multiple && isItemSelected(item)"
                            class="w-4 h-4 text-blue-500 animate-in zoom-in duration-300" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" stroke-width="3">
                            <path d="M20 6 9 17l-5-5" />
                        </svg>
                    </button>

                    <div v-if="filteredData.length === 0" class="px-4 py-8 text-center">
                        <p class="text-sm text-slate-400">No results found for "{{ searchQuery }}"</p>
                    </div>
                </div>
            </div>
        </Transition>

        <p v-if="error" class="mt-1.5 px-1 text-xs font-semibold text-red-500 animate-in slide-in-from-top-1">
            {{ error }}
        </p>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';

interface Item {
    label: string;
    value: string;
}

interface Props {
    title: string;
    data: Item[];
    error?: string;
    multiple?: boolean;
    modelValue?: string | string[];
}

const props = defineProps<Props>();
const emit = defineEmits(['update:modelValue', 'change']);

const container = ref<HTMLElement | null>(null);
const isOpen = ref(false);
const searchQuery = ref('');
const selectedItems = ref<Item[]>([]);

// Initialize selected items from modelValue
watch(() => props.modelValue, (val) => {
    if (props.multiple) {
        const values = Array.isArray(val) ? val : (val ? [val] : []);
        selectedItems.value = props.data.filter(item => values.includes(item.value));
    } else {
        const match = props.data.find(item => item.value === val);
        selectedItems.value = match ? [match] : [];
    }
}, { immediate: true });

const filteredData = computed(() => {
    if (!searchQuery.value) return props.data;
    const query = searchQuery.value.toLowerCase();
    return props.data.filter(item =>
        item.label.toLowerCase().includes(query)
    );
});

const displayValue = computed(() => {
    if (props.multiple) return '';
    return selectedItems.value[0]?.label || '';
});

const isItemSelected = (item: Item) => {
    return selectedItems.value.some(i => i.value === item.value);
};

const toggleDropdown = () => {
    isOpen.value = !isOpen.value;
    if (isOpen.value) searchQuery.value = '';
};

const selectItem = (item: Item) => {
    if (props.multiple) {
        const index = selectedItems.value.findIndex(i => i.value === item.value);
        if (index > -1) {
            selectedItems.value.splice(index, 1);
        } else {
            selectedItems.value.push(item);
        }
        const values = selectedItems.value.map(i => i.value);
        emit('update:modelValue', values);
        emit('change', selectedItems.value);
    } else {
        selectedItems.value = [item];
        isOpen.value = false;
        emit('update:modelValue', item.value);
        emit('change', item);
    }
};

const removeItem = (item: Item) => {
    selectedItems.value = selectedItems.value.filter(i => i.value !== item.value);
    const values = selectedItems.value.map(i => i.value);
    emit('update:modelValue', values);
    emit('change', selectedItems.value);
};

// Handle clicks outside to close dropdown
const handleClickOutside = (event: MouseEvent) => {
    if (container.value && !container.value.contains(event.target as Node)) {
        isOpen.value = false;
    }
};

onMounted(() => {
    document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside);
});
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
    width: 4px;
}

.custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
    background: #e2e8f0;
    border-radius: 10px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: #cbd5e1;
}

.animate-in {
    animation-duration: 300ms;
}

@keyframes zoom-in {
    from {
        transform: scale(0.5);
        opacity: 0;
    }

    to {
        transform: scale(1);
        opacity: 1;
    }
}

.zoom-in {
    animation-name: zoom-in;
}
</style>